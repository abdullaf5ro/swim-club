import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export type Child = { name: string; age: string; health: string };

type Props = {
  index: number;
  child: Child;
  /** red name field when the name is missing */
  showError: boolean;
  labels: { title: string; name: string; namePh: string; age: string; health: string; healthPh: string };
  onChange: (child: Child) => void;
};

/** One child: name (required), age, health note (optional). */
export default function ChildForm({ index, child, showError, labels, onChange }: Props) {
  const field = "grid gap-space-1 text-[13px] font-semibold text-ink-muted";
  const input =
    "h-(--control-m) rounded-(--radius-s) border-line-strong bg-surface-raised px-space-3 text-base font-normal text-ink md:text-base placeholder:text-ink-muted focus-visible:border-gulf focus-visible:ring-2 focus-visible:ring-focus-ring/30";
  const nameMissing = showError && !child.name.trim();
  return (
    <div className="mb-space-3 grid gap-space-2 rounded-(--radius-none) border border-line p-space-4">
      <b className="font-display">{labels.title}</b>
      <div className="grid grid-cols-[1fr_2fr] gap-2">
        <Label htmlFor={`a${index}`} className={field}>
          {labels.age}
          <Input
            id={`a${index}`}
            inputMode="numeric"
            maxLength={2}
            placeholder="6"
            value={child.age}
            onChange={(e) => onChange({ ...child, age: e.target.value })}
            className={input}
          />
        </Label>
        <Label htmlFor={`n${index}`} className={field}>
          {labels.name}
          <Input
            id={`n${index}`}
            placeholder={labels.namePh}
            value={child.name}
            aria-invalid={nameMissing || undefined}
            onChange={(e) => onChange({ ...child, name: e.target.value })}
            className={cn(input, nameMissing && "border-danger bg-danger-soft")}
          />
        </Label>
      </div>
      <Label htmlFor={`h${index}`} className={field}>
        {labels.health}
        <Input
          id={`h${index}`}
          placeholder={labels.healthPh}
          value={child.health}
          onChange={(e) => onChange({ ...child, health: e.target.value })}
          className={input}
        />
      </Label>
    </div>
  );
}
