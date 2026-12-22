-- Every hour, call the expire-bookings edge function.
-- The shared password is generated here and lives only in Vault, never in the code.
create extension if not exists pg_cron;
create extension if not exists pg_net;

select vault.create_secret(encode(extensions.gen_random_bytes(32), 'hex'), 'swim_cron_secret');

create function public.check_cron_secret(p_secret text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from vault.decrypted_secrets
                 where name = 'swim_cron_secret' and decrypted_secret = p_secret)
$$;
revoke execute on function public.check_cron_secret(text) from public, anon, authenticated;
grant execute on function public.check_cron_secret(text) to service_role;

select cron.schedule('swim-expire-bookings', '0 * * * *', $$
  select net.http_post(
    url := 'https://drexmtvbeximjogsduvw.supabase.co/functions/v1/expire-bookings',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret',
      (select decrypted_secret from vault.decrypted_secrets where name = 'swim_cron_secret')),
    body := '{}'::jsonb)
$$);
