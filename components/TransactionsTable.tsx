import PaymentStatusBadge from "@/components/PaymentStatusBadge";
import { T, money } from "@/lib/data";
import type { PaymentState } from "@/lib/supabase";

export type Transaction = {
  id: number;
  new_status: PaymentState;
  source: string;
  detail: string | null;
  created_at: string;
  bookings: { ref_no: number; amount_kwd: number | null } | null;
};

const t = T.ar;
const when = (iso: string) => new Date(iso).toLocaleString("ar-KW", { dateStyle: "short", timeStyle: "short" });

/** Every payment movement of every booking, newest first (the payment_events table). */
export default function TransactionsTable({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) return <p className="text-ink-muted">ما فيه عمليات للحين.</p>;
  return (
    <div className="overflow-x-auto border border-line bg-card" tabIndex={0} role="region" aria-label="العمليات">
      <table className="w-full text-start text-[13px]">
        <thead className="bg-surface-sunken text-ink-muted">
          <tr>
            {["الحجز", "الحالة", "المبلغ", "الوقت", "المصدر"].map((h) => (
              <th key={h} scope="col" className="px-space-3 py-space-2 text-start font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((x) => (
            <tr key={x.id} className="border-t border-line">
              <td className="px-space-3 py-space-2 font-numeric text-base font-bold whitespace-nowrap">
                {x.bookings && `SW-${x.bookings.ref_no}`}
              </td>
              <td className="px-space-3 py-space-2 whitespace-nowrap">
                <PaymentStatusBadge status={x.new_status}>{t.statuses[x.new_status]}</PaymentStatusBadge>
              </td>
              <td className="px-space-3 py-space-2 whitespace-nowrap">
                {x.bookings && x.bookings.amount_kwd !== null && money(Number(x.bookings.amount_kwd), "ar")}
              </td>
              <td className="px-space-3 py-space-2 whitespace-nowrap">{when(x.created_at)}</td>
              <td className="px-space-3 py-space-2 text-ink-muted">
                <bdi>
                  {x.source}
                  {x.detail && ` · ${x.detail}`}
                </bdi>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
