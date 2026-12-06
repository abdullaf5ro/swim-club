import PriceSummary from "@/components/PriceSummary";

type Props = {
  title: string;
  subtitle: string;
  refLabel: string;
  refNo: string;
  /** one row per child: name + "group · shift time" */
  kids: { name: string; detail: string }[];
  paidLabel: string;
  paid: string;
  note: string;
};

/** Big lane-rope check drawn in SVG (flat token colours, square caps). */
function SuccessCheck() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" className="mx-auto">
      <circle cx="60" cy="60" r="56" fill="var(--success-soft)" />
      <circle cx="60" cy="60" r="40" fill="var(--success)" />
      {Array.from({ length: 18 }, (_, k) => {
        const a = (k / 18) * Math.PI * 2;
        return (
          <circle
            key={k}
            cx={(60 + 50 * Math.cos(a)).toFixed(2)}
            cy={(60 + 50 * Math.sin(a)).toFixed(2)}
            r="3"
            fill={k % 2 ? "var(--gulf)" : "var(--rose)"}
          />
        );
      })}
      <path d="M42 61l12 12 25-26" fill="none" stroke="var(--surface-raised)" strokeWidth="7" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

/** Success screen: green check, registration number, each child, amount paid. */
export default function ConfirmationCard({ title, subtitle, refLabel, refNo, kids, paidLabel, paid, note }: Props) {
  return (
    <div className="pt-1.5 text-center">
      <SuccessCheck />
      <h1 className="mb-space-1 mt-space-2 font-display text-[28px] font-extrabold leading-[1.35]">{title}</h1>
      <p className="m-0 text-[15px] text-ink-muted">{subtitle}</p>
      <div className="mb-space-4 mt-space-2 inline-block rounded-(--radius-xs) bg-surface-sunken px-space-3 py-space-1 font-semibold text-ink">
        {refLabel}: <span className="font-numeric text-xl font-bold">{refNo}</span>
      </div>
      <PriceSummary lines={[]} totalLabel={paidLabel} total={paid}>
        {kids.map((c, i) => (
          <div key={i} className="flex justify-between gap-space-2 border-b border-line py-space-2 text-start last:border-0">
            <b>{c.name}</b>
            <span className="text-sm text-ink-muted">{c.detail}</span>
          </div>
        ))}
      </PriceSummary>
      <p className="mt-space-3 text-center text-[13px] text-ink-muted">{note}</p>
    </div>
  );
}
