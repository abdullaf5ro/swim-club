"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Props = {
  options: string[];
  /** index of the chosen option */
  value: number;
  onChange: (index: number) => void;
};

/** Period choice chips (Dec–Jan, Jan–Feb). */
export default function PeriodChip({ options, value, onChange }: Props) {
  return (
    <ToggleGroup
      value={[String(value)]}
      onValueChange={(v) => {
        if (v.length) onChange(Number(v[v.length - 1]));
      }}
      className="flex w-full flex-wrap gap-space-2"
    >
      {options.map((p, i) => (
        <ToggleGroupItem
          key={p}
          value={String(i)}
          className="h-(--control-m) rounded-(--radius-pill) border border-line-strong bg-surface-raised px-space-4 text-[15px] font-semibold text-ink hover:bg-gulf-soft hover:text-ink data-pressed:border-gulf data-pressed:bg-gulf data-pressed:text-on-gulf"
        >
          {p}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
