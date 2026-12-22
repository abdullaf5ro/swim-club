// Everything that talks to UPayments. Docs: https://developers.upayments.com/reference
// Secrets (Supabase → Edge Functions → Secrets): UPAYMENTS_API_KEY, UPAYMENTS_SECRET_KEY.
const BASE_URL = Deno.env.get("UPAYMENTS_BASE_URL") ?? "https://sandboxapi.upayments.com/api/v1";

/** The exact address we give the gateway. Its signature covers this text, so both sides must match. */
export const WEBHOOK_URL = `${Deno.env.get("SUPABASE_URL")}/functions/v1/payment-webhook`;

function secret(name: string) {
  const v = Deno.env.get(name);
  if (!v) throw new Error(`Missing secret ${name}`);
  return v;
}

export async function hmacBase64(key: string, message: string) {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(message)));
  return btoa(String.fromCharCode(...sig));
}

function sameText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Signed call to the gateway. `path` is what comes after /api/v1/. */
async function call(method: "GET" | "POST", path: string, payload?: unknown) {
  const body = payload ? JSON.stringify(payload) : "";
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const res = await fetch(`${BASE_URL}/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${secret("UPAYMENTS_API_KEY")}`,
      "X-Timestamp": timestamp,
      "X-Signature": await hmacBase64(secret("UPAYMENTS_SECRET_KEY"), timestamp + method + path + body),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: body || undefined,
    signal: AbortSignal.timeout(25_000),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.status) {
    throw new Error(`UPayments ${path.split(/[/?]/)[0]} ${res.status}: ${json?.message ?? "no message"}`);
  }
  return json.data;
}

export async function createCharge(c: {
  bookingId: string; refNo: number; amount: number; lang: string; returnUrl: string;
}): Promise<{ link: string; sessionId: string | null }> {
  const data = await call("POST", "charge", {
    order: {
      id: c.bookingId,
      reference: `SW-${c.refNo}`,
      description: `Swim Club booking SW-${c.refNo}`,
      currency: "KWD",
      amount: c.amount,
    },
    reference: { id: `SW-${c.refNo}` },
    language: c.lang,
    returnUrl: c.returnUrl,
    cancelUrl: c.returnUrl,
    notificationUrl: WEBHOOK_URL,
    paymentLinkExpiryInMinutes: 30,
  });
  if (!data?.link) throw new Error("UPayments charge: no payment link");
  const sessionId = data.session_id ?? data.sessionId ?? new URL(data.link).searchParams.get("session_id");
  return { link: data.link, sessionId };
}

export type Transaction = {
  result: string | null;
  status: string | null;
  track_id: string | null;
  total_price: string;
  currency_type: string;
  merchant_requested_order_id: string;
};

/** Ask the gateway itself what happened to a payment. */
export async function getTransaction(by: { trackId: string } | { sessionId: string }): Promise<Transaction> {
  const path = "trackId" in by
    ? `get-payment-status/${encodeURIComponent(by.trackId)}`
    : `get-payment-status?session_id=${encodeURIComponent(by.sessionId)}`;
  return (await call("GET", path)).transaction;
}

/** Captured, for this booking, for the full price we asked for. */
export function isFullPayment(t: Transaction, bookingId: string, amount: number) {
  return t.result === "CAPTURED" && t.merchant_requested_order_id === bookingId &&
    t.currency_type === "KWD" && Number(t.total_price) === amount;
}

/** Signature is valid for one minute and covers timestamp + address + raw body. */
export async function isGenuineWebhook(headers: Headers, rawBody: string) {
  const timestamp = headers.get("x-timestamp") ?? "";
  const signature = headers.get("x-signature") ?? "";
  if (!/^\d+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 60) return false;
  const expected = await hmacBase64(secret("UPAYMENTS_SECRET_KEY"), `${timestamp}POST${WEBHOOK_URL}${rawBody}`);
  return sameText(expected, signature);
}

/** Values are not URL-encoded, so split by hand instead of using URLSearchParams. */
export function parseWebhook(rawBody: string): Record<string, string> {
  return Object.fromEntries(rawBody.split("&").filter((p) => p.includes("="))
    .map((p) => [p.slice(0, p.indexOf("=")), p.slice(p.indexOf("=") + 1)]));
}
