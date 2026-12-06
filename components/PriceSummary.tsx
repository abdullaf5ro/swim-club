import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export type PriceLine = { label: React.ReactNode; value: string; discount?: boolean };

type Props = {
  lines: PriceLine[];
  totalLabel: string;
  total: string;
  /** old price shown struck through next to the total */
  oldTotal?: string;
  /** compact look used on the Pay screen (no line above the total) */
  compact?: boolean;
  /** extra rows shown above the lines (used by ConfirmationCard) */
  children?: React.ReactNode;
};

/** Subtotal, discount (green) and total. */
export default function PriceSummary({ lines, totalLabel, total, oldTotal, compact, children }: Props) {
  return (
    <Card className="gap-space-2 rounded-(--radius-none) border border-line p-space-4 text-start text-base ring-0">
      {children}
      {lines.map((l, i) => (
        <div
          key={i}
          className={cn("flex items-baseline justify-between gap-space-2 text-[15px]", l.discount && "font-semibold text-success")}
        >
          <span>{l.label}</span>
          <span className="whitespace-nowrap font-numeric text-[17px] font-semibold">{l.value}</span>
        </div>
      ))}
      {!compact && (lines.length > 0 || children) && (
        <Separator className="my-space-1 border-t border-dashed border-line bg-transparent" />
      )}
      <div className="flex items-baseline justify-between gap-space-2 text-[19px] font-bold">
        <span>{totalLabel}</span>
        <span className="whitespace-nowrap font-numeric text-2xl font-bold">
          {oldTotal && <span className="me-space-2 text-[17px] font-semibold text-ink-muted line-through">{oldTotal}</span>}
          {total}
        </span>
      </div>
    </Card>
  );
}
