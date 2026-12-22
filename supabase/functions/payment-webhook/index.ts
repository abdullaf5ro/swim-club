// UPayments calls this when a payment's result changes. It is the only path to "paid"
// besides the hourly check, which asks the gateway the same question.
import { db, setStatus } from "../_shared/db.ts";
import { getTransaction, isFullPayment, isGenuineWebhook, parseWebhook } from "../_shared/upayments.ts";

const FAILED = ["NOT CAPTURED", "FAILED", "DECLINED", "ERROR"];

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method not allowed", { status: 405 });
  const rawBody = await req.text();
  if (!(await isGenuineWebhook(req.headers, rawBody))) {
    console.warn("webhook rejected: bad signature or too old");
    return new Response("invalid signature", { status: 401 });
  }

  const event = parseWebhook(rawBody);
  const bookingId = event.requested_order_id;
  const { data: booking, error } = await db.from("bookings")
    .select("payment_status, amount_kwd").eq("id", bookingId).maybeSingle();
  if (error) {
    console.error("booking lookup", error.message);
    return new Response("lookup failed", { status: 500 });
  }
  if (!booking) {
    console.warn("webhook for unknown booking", bookingId);
    return new Response("OK");
  }
  if (booking.payment_status === "paid") {
    console.log("duplicate webhook ignored", bookingId);
    return new Response("OK");
  }

  try {
    if (event.result === "CAPTURED") {
      // Second lock: the sandbox signing key is public, so ask the gateway directly before trusting it.
      const t = await getTransaction({ trackId: event.track_id });
      if (!isFullPayment(t, bookingId, Number(booking.amount_kwd))) {
        console.error("captured webhook does not match the booking", bookingId, t.result, t.total_price);
        return new Response("OK");
      }
      await db.from("bookings").update({ payment_track_id: event.track_id }).eq("id", bookingId);
      const changed = await setStatus(bookingId, "paid", "webhook", `CAPTURED ${event.payment_type ?? ""}`.trim());
      console.log(changed ? "booking paid" : "duplicate webhook ignored", bookingId);
    } else if (FAILED.includes(event.result) && event.isTerminalStatus === "1") {
      // On the hosted page a final "not captured" means its 30 minutes ran out.
      // The page is closed for good, so the next Pay click may open a new one.
      await db.from("bookings").update({ payment_url: null }).eq("id", bookingId);
      const changed = await setStatus(bookingId, "expired", "webhook", "Payment page ran out of time");
      console.log(changed ? "booking expired" : "already closed", bookingId);
    } else if (FAILED.includes(event.result)) {
      // Declined, but the same page still accepts another card, so its link is kept for a retry.
      const reason = failureReason(event);
      const changed = await setStatus(bookingId, "failed", "webhook", reason);
      console.log(changed ? "booking failed" : "repeated failure ignored", bookingId, reason);
    } else {
      // CANCELED and in-between results: the customer can still pay, the hourly check expires it later.
      console.log("no status change for", event.result, bookingId);
    }
    return new Response("OK");
  } catch (e) {
    console.error("payment-webhook failed", bookingId, (e as Error).message);
    return new Response("processing failed", { status: 500 });
  }
});

function failureReason(event: Record<string, string>) {
  try {
    const g = JSON.parse(event.gateway_response);
    return `${event.result}: ${g.gatewayCode ?? g.acquirerMessage ?? "no reason given"}`;
  } catch {
    return event.result;
  }
}
