import { createClient } from "@supabase/supabase-js";

// Both values are public by design: they only allow what the database policies allow.
// The secret keys (service role, UPayments) live in Supabase and never reach this code.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);

export type PaymentState = "pending" | "awaiting_payment" | "paid" | "failed" | "expired";
