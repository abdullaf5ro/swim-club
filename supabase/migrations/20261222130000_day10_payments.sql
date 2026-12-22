-- Day 10: bookings that can take money.
-- Rule of the whole file: the browser can create and read a booking, but only the
-- service role (edge functions) can change payment_status.

-- ---------- tables ----------
create table public.services (
  id        smallint primary key,            -- same order as the seasons in lib/data.ts
  name_ar   text not null,
  name_en   text not null,
  price_kwd numeric(8,3) not null check (price_kwd > 0),
  is_open   boolean not null default true
);

insert into public.services (id, name_ar, name_en, price_kwd, is_open) values
  (0, 'الموسم الشتوي', 'Winter season', 45, true),
  (1, 'موسم الربيع',   'Spring season', 40, true),
  (2, 'الموسم الصيفي', 'Summer season', 50, false);

create table public.bookings (
  id             uuid primary key default gen_random_uuid(),
  ref_no         bigint generated always as identity (start with 24001),
  service_id     smallint not null references public.services(id),
  period         smallint not null check (period between 0 and 1),
  shift          text not null check (shift in ('m', 'e')),
  group_index    smallint not null check (group_index between 0 and 2),
  children       jsonb not null,              -- [{name, age, health}], 1 to 6
  lang           text not null default 'ar' check (lang in ('ar', 'en')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'awaiting_payment', 'paid', 'failed', 'expired')),
  amount_kwd     numeric(8,3),                -- what the server asked the gateway to charge
  payment_url         text,                   -- hosted page that can still be paid
  payment_session_id  text,
  payment_track_id    text,
  payment_claimed_at  timestamptz,            -- lock: a charge is being created right now
  payment_started_at  timestamptz,
  paid_at             timestamptz,
  created_at     timestamptz not null default now()
);
create index bookings_awaiting_idx on public.bookings (payment_started_at)
  where payment_status = 'awaiting_payment';

-- Audit log: one row for every payment_status change.
create table public.payment_events (
  id         bigint generated always as identity primary key,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  old_status text not null,
  new_status text not null,
  source     text not null check (source in ('initiate', 'webhook', 'cron')),
  detail     text,
  created_at timestamptz not null default now()
);
create index payment_events_booking_idx on public.payment_events (booking_id, created_at);

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- ---------- who may do what ----------
alter table public.services       enable row level security;
alter table public.bookings       enable row level security;
alter table public.payment_events enable row level security;
alter table public.admins         enable row level security;

revoke all on public.services, public.bookings, public.payment_events, public.admins
  from anon, authenticated;

-- No insert/update/delete grant exists for the browser, not even for admins.
grant select on public.services to anon, authenticated;
grant select on public.bookings, public.payment_events, public.admins to authenticated;
grant all on public.services, public.bookings, public.payment_events, public.admins to service_role;

create policy "anyone reads services" on public.services
  for select to anon, authenticated using (true);
create policy "users see their own admin row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));
create policy "admins read bookings" on public.bookings
  for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins read payment events" on public.payment_events
  for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- ---------- price: computed in the database, never sent by the browser ----------
create function public.booking_total(p_service smallint, p_children int)
returns numeric language sql stable set search_path = '' as $$
  select round(s.price_kwd * p_children
    * case when p_children >= 3 then 0.85 when p_children = 2 then 0.90 else 1 end, 3)
  from public.services s where s.id = p_service
$$;

-- ---------- what the customer's browser may call ----------
create function public.create_booking(
  p_service smallint, p_period smallint, p_shift text, p_group smallint, p_children jsonb, p_lang text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_children jsonb;
begin
  if not exists (select 1 from public.services where id = p_service and is_open) then
    raise exception 'service_not_open';
  end if;
  if jsonb_typeof(p_children) is distinct from 'array'
     or jsonb_array_length(p_children) not between 1 and 6 then
    raise exception 'invalid_children';
  end if;
  -- keep only the fields we know, trimmed and length-limited
  select jsonb_agg(jsonb_build_object(
           'name',   left(btrim(coalesce(c->>'name', '')), 80),
           'age',    left(btrim(coalesce(c->>'age', '')), 3),
           'health', left(btrim(coalesce(c->>'health', '')), 300)) order by n)
    into v_children
    from jsonb_array_elements(p_children) with ordinality as t(c, n);
  if exists (select 1 from jsonb_array_elements(v_children) c where c->>'name' = '') then
    raise exception 'invalid_children';
  end if;

  insert into public.bookings (service_id, period, shift, group_index, children, lang)
  values (p_service, p_period, p_shift, p_group, v_children, p_lang)
  returning id into v_id;
  return v_id;
end $$;

-- The random booking id works like a private link. Health notes are never returned.
create function public.get_booking(p_id uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'id', b.id, 'ref_no', b.ref_no, 'service_id', b.service_id, 'period', b.period,
    'shift', b.shift, 'group_index', b.group_index, 'lang', b.lang,
    'payment_status', b.payment_status,
    'children', (select jsonb_agg(c->>'name') from jsonb_array_elements(b.children) c),
    'subtotal', s.price_kwd * jsonb_array_length(b.children),
    'total', coalesce(b.amount_kwd,
                      public.booking_total(b.service_id, jsonb_array_length(b.children))))
  from public.bookings b join public.services s on s.id = b.service_id
  where b.id = p_id
$$;

-- ---------- what only the edge functions may call ----------

-- Double-tap guard. Exactly one caller at a time gets "go"; the others get the same
-- payment page back ("reuse") or are told to wait ("busy"). The gateway has no
-- idempotency key, so this row lock is what prevents two charges.
create function public.claim_payment(p_id uuid)
returns jsonb language plpgsql set search_path = '' as $$
declare b public.bookings;
begin
  select * into b from public.bookings where id = p_id for update;
  if not found then return jsonb_build_object('action', 'not_found'); end if;
  if b.payment_status = 'paid' then return jsonb_build_object('action', 'already_paid'); end if;

  -- The page is valid for 30 minutes at the gateway; stop handing it out a little earlier.
  if b.payment_url is not null and b.payment_started_at > now() - interval '25 minutes' then
    return jsonb_build_object('action', 'reuse', 'url', b.payment_url);
  end if;
  -- The old page may still be payable for its last minutes: never open a second one beside it.
  if b.payment_url is not null and b.payment_started_at > now() - interval '35 minutes' then
    return jsonb_build_object('action', 'busy');
  end if;
  if b.payment_claimed_at > now() - interval '40 seconds' then
    return jsonb_build_object('action', 'busy');
  end if;

  update public.bookings
     set payment_claimed_at = now(),
         amount_kwd = public.booking_total(service_id, jsonb_array_length(children))
   where id = p_id returning * into b;
  return jsonb_build_object('action', 'go', 'amount', b.amount_kwd, 'ref_no', b.ref_no, 'lang', b.lang);
end $$;

-- The state machine. This is the only place that writes payment_status.
-- Returns false when the move is not allowed (for example a duplicate webhook).
create function public.set_payment_status(p_id uuid, p_new text, p_source text, p_detail text default null)
returns boolean language plpgsql set search_path = '' as $$
declare v_old text;
begin
  select payment_status into v_old from public.bookings where id = p_id for update;
  if not found then return false; end if;
  if not (case p_new
      when 'awaiting_payment' then v_old in ('pending', 'failed', 'expired')
      -- a late success still counts: the customer's money was taken
      when 'paid'    then v_old in ('awaiting_payment', 'failed', 'expired')
      when 'failed'  then v_old = 'awaiting_payment'
      when 'expired' then v_old = 'awaiting_payment'
      else false end) then
    return false;
  end if;
  update public.bookings
     set payment_status = p_new,
         paid_at = case when p_new = 'paid' then now() else paid_at end,
         payment_url = case when p_new in ('paid', 'expired') then null else payment_url end
   where id = p_id;
  insert into public.payment_events (booking_id, old_status, new_status, source, detail)
  values (p_id, v_old, p_new, p_source, left(p_detail, 300));
  return true;
end $$;

-- New functions are callable by everyone unless we say otherwise.
revoke execute on function
  public.booking_total(smallint, int),
  public.create_booking(smallint, smallint, text, smallint, jsonb, text),
  public.get_booking(uuid),
  public.claim_payment(uuid),
  public.set_payment_status(uuid, text, text, text)
  from public, anon, authenticated;
grant execute on function
  public.create_booking(smallint, smallint, text, smallint, jsonb, text),
  public.get_booking(uuid) to anon, authenticated;
grant execute on function
  public.booking_total(smallint, int),
  public.claim_payment(uuid),
  public.set_payment_status(uuid, text, text, text) to service_role;

-- ---------- live updates ----------
-- Admin panel: normal realtime, filtered by the admin policy above.
alter publication supabase_realtime add table public.bookings;

-- Customer page: a "something changed" ping on a channel named after the booking.
-- It carries no data; the page then re-reads the booking through get_booking().
create function public.ping_booking() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform realtime.send('{}'::jsonb, 'changed', 'booking:' || new.id, false);
  return null;
end $$;
revoke execute on function public.ping_booking() from public, anon, authenticated;
create trigger bookings_ping after update of payment_status on public.bookings
  for each row when (old.payment_status is distinct from new.payment_status)
  execute function public.ping_booking();
