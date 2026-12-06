"use client";

import { Check } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export type PayId = "knet" | "card" | "apple";

type Props = {
  value: PayId;
  cardLabel: string;
  onChange: (id: PayId) => void;
};

/** KNET (default), Credit card, Apple Pay. */
export default function PaymentMethod({ value, cardLabel, onChange }: Props) {
  const methods: [PayId, string, string, string][] = [
    ["knet", "KNET", "#1d4f91", "KNET"], // KNET brand mark
    ["card", cardLabel, "var(--ink)", "VISA"],
    ["apple", "Apple Pay", "var(--ink)", ""],
  ];
  return (
    <RadioGroup value={value} onValueChange={(v) => onChange(v as PayId)} className="gap-space-2">
      {methods.map(([id, name, colour, short]) => {
        const on = value === id;
        return (
          <label
            key={id}
            className={cn(
              "flex min-h-(--control-l) w-full cursor-pointer items-center gap-space-3 rounded-(--radius-none) border bg-surface-raised px-space-4 py-space-3 text-start",
              on ? "border-2 border-gulf bg-gulf-soft" : "border-line"
            )}
          >
            <span
              className="grid h-7 w-[42px] place-items-center rounded-(--radius-xs) font-numeric text-[13px] font-bold text-white"
              style={{ background: colour }}
            >
              {short}
            </span>
            <span className="font-semibold">{name}</span>
            <span className="relative ms-auto grid place-items-center">
              <RadioGroupItem
                value={id}
                aria-label={name}
                className="size-[22px] rounded-(--radius-pill) border-2 border-line-strong data-checked:border-gulf data-checked:bg-gulf [&_[data-slot=radio-group-indicator]]:hidden"
              />
              {on && <Check className="pointer-events-none absolute size-3.5 text-on-gulf" strokeWidth={3} strokeLinecap="square" strokeLinejoin="miter" />}
            </span>
          </label>
        );
      })}
    </RadioGroup>
  );
}
