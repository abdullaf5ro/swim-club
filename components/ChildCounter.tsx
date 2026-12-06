import { Button } from "@/components/ui/button";

type Props = {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (n: number) => void;
};

/** − / + how many children (1–6). */
export default function ChildCounter({ label, value, min = 1, max = 6, onChange }: Props) {
  const round =
    "size-(--control-m) rounded-(--radius-pill) border-line-strong bg-surface-raised font-numeric text-[22px] font-semibold text-gulf hover:bg-gulf-soft hover:text-gulf";
  return (
    <div className="flex items-center justify-between gap-space-3 rounded-(--radius-none) border border-line px-space-3 py-space-2">
      <span className="text-[15px] font-semibold">{label}</span>
      <div className="flex items-center gap-2.5">
        <Button variant="outline" className={round} aria-label="-" onClick={() => value > min && onChange(value - 1)}>
          −
        </Button>
        <b className="min-w-6 text-center font-numeric text-2xl font-bold leading-none">{value}</b>
        <Button variant="outline" className={round} aria-label="+" onClick={() => value < max && onChange(value + 1)}>
          +
        </Button>
      </div>
    </div>
  );
}
