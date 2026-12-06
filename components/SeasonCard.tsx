import { Card } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import { cn } from "@/lib/utils";

type Props = {
  /** 0, 1 or 2: picks the pool picture colours */
  index: number;
  title: string;
  /** dates (and days) line */
  meta: string;
  /** open seasons show a price and can be picked */
  open: boolean;
  badge: string;
  price?: string;
  perKid?: string;
  onSelect?: () => void;
};

/** Flat pool colours (no gradients): solid gulf blue for open seasons, steel grey for a closed one. */
const POOL_FILL = ["var(--gulf)", "var(--gulf)", "var(--steel)"];

/** Drawn pool seen from above: water + lane ropes (rose and white floats). */
function PoolPicture({ index }: { index: number }) {
  return (
    <svg className="size-[84px] flex-none overflow-hidden" viewBox="0 0 84 84" aria-hidden="true">
      <rect width="84" height="84" fill={POOL_FILL[index]} />
      {[21, 42, 63].map((y) => (
        <g key={y}>
          {Array.from({ length: 12 }, (_, k) => (
            <rect key={k} x={k * 7 + 0.5} y={y - 2.5} width="5" height="5" fill={k % 2 ? "var(--surface-raised)" : "var(--rose)"} />
          ))}
        </g>
      ))}
      <path d="M0 10 Q10 6 20 10 T40 10 T60 10 T84 10" stroke="var(--surface-raised)" strokeOpacity="0.35" fill="none" strokeWidth="2" />
      <path d="M0 52 Q10 48 20 52 T40 52 T60 52 T84 52" stroke="var(--surface-raised)" strokeOpacity="0.3" fill="none" strokeWidth="2" />
    </svg>
  );
}

/** Season card with pool picture, dates and price. Closed seasons are greyed out. */
export default function SeasonCard({ index, title, meta, open, badge, price, perKid, onSelect }: Props) {
  const card = (
    <Card
      className={cn(
        "mb-space-3 flex-row items-center gap-space-3 rounded-(--radius-none) border border-line p-space-3 text-start text-base ring-0",
        open ? "bg-surface-raised transition-colors group-hover/season:border-gulf" : "bg-surface text-disabled-ink"
      )}
    >
      <PoolPicture index={index} />
      <div className="grid flex-1 gap-0.5">
        <span className={cn("font-display text-[17px] font-bold", !open && "text-disabled-ink")}>{title}</span>
        <span className="text-sm text-ink-muted">{meta}</span>
        <StatusBadge status={open ? "open" : "full"}>{badge}</StatusBadge>
      </div>
      {open && (
        <div className="text-center">
          <div className="whitespace-nowrap font-numeric text-2xl font-bold leading-none text-ink">{price}</div>
          <div className="text-[13px] text-ink-muted">{perKid}</div>
        </div>
      )}
    </Card>
  );

  if (!open) return card;
  return (
    <button type="button" onClick={onSelect} className="group/season block w-full cursor-pointer text-start">
      {card}
    </button>
  );
}
