// Runs every hour (pg_cron). Bookings that waited over an hour for a payment become "expired".
// UPayments never resends a lost webhook, so we ask the gateway first in case the customer did pay.
import { db, setStatus } from "../_shared/db.ts";
import { getTransaction, isFullPayment } from "../_shared/upayments.ts";

Deno.serve(async (req) => {
  const { data: allowed } = await db.rpc("check_cron_secret", { p_secret: req.headers.get("x-cron-secret") ?? "" });
  if (!allowed) return new Response("unauthorized", { status: 401 });

  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { data: stale, error } = await db.from("bookings")
    .select("id, amount_kwd, payment_session_id")
    .eq("payment_status", "awaiting_payment").lt("payment_started_at", hourAgo).limit(100);
  if (error) return new Response(error.message, { status: 500 });

  const counts = { paid: 0, expired: 0, skipped: 0 };
  for (const b of stale) {
    try {
      const t = b.payment_session_id ? await getTransaction({ sessionId: b.payment_session_id }) : null;
      if (t?.result === "CAPTURED") {
        if (!isFullPayment(t, b.id, Number(b.amount_kwd))) throw new Error("captured amount does not match");
        await db.from("bookings").update({ payment_track_id: t.track_id }).eq("id", b.id);
        if (await setStatus(b.id, "paid", "cron", "CAPTURED, webhook was missed")) counts.paid++;
      } else if (await setStatus(b.id, "expired", "cron", "No payment after 1 hour")) counts.expired++;
    } catch (e) {
      counts.skipped++; // unknown is not the same as unpaid: try again next hour
      console.error("expire-bookings skipped", b.id, (e as Error).message);
    }
  }
  console.log("expire-bookings", counts);
  return Response.json(counts);
});
