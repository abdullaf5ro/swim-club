// The Pay button calls this with ONE thing: the booking id.
// Price, currency and reference are all worked out here from the database.
import { db, setStatus } from "../_shared/db.ts";
import { createCharge } from "../_shared/upayments.ts";

const SITE_URL = Deno.env.get("SITE_URL") ?? "https://swim-club-nu.vercel.app";
const ALLOWED_ORIGINS = [SITE_URL, "http://localhost:3000"];
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const site = ALLOWED_ORIGINS.includes(origin) ? origin : SITE_URL;
  const headers = {
    "Access-Control-Allow-Origin": site,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Content-Type": "application/json",
    Vary: "Origin",
  };
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply(405, { error: "method_not_allowed" });

  // Only bookingId is read. An "amount" in the body is never looked at.
  const { bookingId } = await req.json().catch(() => ({}));
  if (typeof bookingId !== "string" || !UUID.test(bookingId)) return reply(400, { error: "invalid_booking" });

  const { data: claim, error } = await db.rpc("claim_payment", { p_id: bookingId });
  if (error) {
    console.error("claim_payment", error.message);
    return reply(500, { error: "server_error" });
  }
  if (claim.action === "not_found") return reply(404, { error: "not_found" });
  if (claim.action === "already_paid") return reply(409, { error: "already_paid" });
  if (claim.action === "busy") {
    console.log("duplicate pay click ignored", bookingId);
    return reply(409, { error: "busy" });
  }

  try {
    let url: string = claim.url;
    if (claim.action === "go") {
      const charge = await createCharge({
        bookingId,
        refNo: claim.ref_no,
        amount: Number(claim.amount),
        lang: claim.lang,
        returnUrl: `${site}/booking/${bookingId}`,
      });
      const { error: saveError } = await db.from("bookings").update({
        payment_url: charge.link,
        payment_session_id: charge.sessionId,
        payment_started_at: new Date().toISOString(),
        payment_claimed_at: null,
      }).eq("id", bookingId);
      if (saveError) throw new Error(`save charge: ${saveError.message}`);
      url = charge.link;
      console.log("charge created", bookingId, claim.amount, "KWD");
    }
    // Not a move when the booking is already awaiting_payment; that is fine.
    await setStatus(bookingId, "awaiting_payment", "initiate", `Pay clicked (${claim.action})`);
    return reply(200, { url });
  } catch (e) {
    // The claim is left to run out by itself: after a timeout we cannot know whether a charge exists.
    console.error("initiate-payment failed", bookingId, (e as Error).message);
    return reply(502, { error: "gateway_error" });
  }
});
