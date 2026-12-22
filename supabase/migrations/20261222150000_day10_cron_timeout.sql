-- Same hourly job, but wait up to 60 seconds for an answer (the default of 5 is too short for a cold start).
select cron.schedule('swim-expire-bookings', '0 * * * *', $$
  select net.http_post(
    url := 'https://drexmtvbeximjogsduvw.supabase.co/functions/v1/expire-bookings',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret',
      (select decrypted_secret from vault.decrypted_secrets where name = 'swim_cron_secret')),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000)
$$);
