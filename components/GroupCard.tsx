import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import PrimaryButton from "@/components/PrimaryButton";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  time: string;
  spotsLeft: number;
  selected: boolean;
  labels: { left: (n: number) => string; full: string; fullWhy: string; tryOther: string };
  onSelect: () => void;
  /** shown on full groups: "Try the same group in the evening" */
  onTryOther?: () => void;
};

/** A group with its time and StatusBadge. Full groups are grey and cannot be picked. */
export default function GroupCard({ name, time, spotsLeft, selected, labels, onSelect, onTryOther }: Props) {
  const info = (badge: React.ReactNode) => (
    <div className="grid flex-1 gap-0.5">
      <span className="font-display text-[17px] font-bold">{name}</span>
      <span className="font-numeric text-base font-semibold text-ink-muted">{time}</span>
      {badge}
    </div>
  );

  if (spotsLeft === 0) {
    return (
      <Card className="mb-space-3 grid gap-space-2 rounded-(--radius-none) border border-line bg-surface p-space-4 text-base text-disabled-ink ring-0 [&_span.font-bold]:text-disabled-ink">
        {info(<StatusBadge status="full">{labels.full}</StatusBadge>)}
        <div className="text-sm text-ink-muted">{labels.fullWhy}</div>
        {onTryOther && (
          <PrimaryButton look="ghost" onClick={onTryOther}>
            {labels.tryOther}
          </PrimaryButton>
        )}
      </Card>
    );
  }

  return (
    <button type="button" onClick={onSelect} aria-pressed={selected} className="group/grp block w-full cursor-pointer text-start">
      <Card
        className={cn(
          "mb-space-3 flex-row items-center gap-space-3 rounded-(--radius-none) p-space-4 text-base ring-0 transition-colors",
          selected ? "border-2 border-gulf bg-gulf-soft" : "border border-line bg-surface-raised group-hover/grp:border-gulf"
        )}
      >
        {info(<StatusBadge status={spotsLeft <= 3 ? "few" : "open"}>{labels.left(spotsLeft)}</StatusBadge>)}
        {selected && (
          <span className="grid size-6 place-items-center rounded-(--radius-pill) bg-gulf">
            <Check className="size-(--icon-s) text-on-gulf" strokeWidth={3} strokeLinecap="square" strokeLinejoin="miter" />
          </span>
        )}
      </Card>
    </button>
  );
}
