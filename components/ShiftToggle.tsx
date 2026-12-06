"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Shift } from "@/lib/data";

type Props = {
  value: Shift;
  morning: string;
  evening: string;
  onChange: (shift: Shift) => void;
};

/** Morning / Evening segmented switch. */
export default function ShiftToggle({ value, morning, evening, onChange }: Props) {
  const tab =
    "h-(--control-m) rounded-(--radius-pill) border-0 text-[15px] font-semibold text-ink-muted shadow-none hover:text-ink data-active:bg-gulf data-active:text-on-gulf data-active:shadow-none";
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as Shift)}>
      <TabsList className="grid h-auto! w-full grid-cols-2 rounded-(--radius-pill) bg-surface-sunken p-space-1">
        <TabsTrigger value="m" className={tab}>☀︎ {morning}</TabsTrigger>
        <TabsTrigger value="e" className={tab}>☾ {evening}</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
