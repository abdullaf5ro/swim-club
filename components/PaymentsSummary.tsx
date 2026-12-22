import { Card } from "@/components/ui/card";
import PaymentStatusBadge from "@/components/PaymentStatusBadge";
import { T, money } from "@/lib/data";
import type { PaymentState } from "@/lib/supabase";

const t = T.ar;
const states: PaymentState[] = ["paid", "awaiting_payment", "pending", "failed", "expired"];

/** Top of /admin: money received, and how many bookings are in each payment state. */
export default function PaymentsSummary({ bookings }: { bookings: { payment_status: PaymentState; amount_kwd: number | null }[] }) {
  const received = bookings
    .filter((b) => b.payment_status === "paid")
    .reduce((sum, b) => sum + Number(b.amount_kwd), 0);
  return (
    <Card className="mb-space-4 gap-space-3 rounded-(--radius-none) border border-line p-space-4 ring-0">
      <div>
        <p className="text-[13px] text-ink-muted">إجمالي المدفوع</p>
        <p className="font-numeric text-3xl font-bold">{money(received, "ar")}</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-space-5 gap-y-space-2 border-t border-line pt-space-3 sm:grid-cols-5">
        {states.map((s) => (
          <li key={s} className="flex items-center justify-between gap-space-2 sm:flex-col sm:items-start">
            <PaymentStatusBadge status={s}>{t.statuses[s]}</PaymentStatusBadge>
            <b className="font-numeric text-xl">{bookings.filter((b) => b.payment_status === s).length}</b>
          </li>
        ))}
      </ul>
    </Card>
  );
}
