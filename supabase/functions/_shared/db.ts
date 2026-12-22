import { createClient } from "npm:@supabase/supabase-js@2";

/** Service-role client: the only identity allowed to change payment_status. */
export const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

export async function setStatus(bookingId: string, status: string, source: string, detail: string) {
  const { data, error } = await db.rpc("set_payment_status", {
    p_id: bookingId, p_new: status, p_source: source, p_detail: detail,
  });
  if (error) throw new Error(`set_payment_status: ${error.message}`);
  return data as boolean;
}
