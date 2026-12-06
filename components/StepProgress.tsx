import { Progress } from "@/components/ui/progress";

type Props = {
  /** 0-based current step (0–4) */
  step: number;
  /** e.g. "Step 2 of 5 · Pick" */
  label: string;
};

/** 5-step bar + "Step X of 5". Each segment is a shadcn Progress bar. */
export default function StepProgress({ step, label }: Props) {
  return (
    <div className="grid gap-space-2">
      <div className="grid grid-cols-5 gap-space-1" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Progress
            key={i}
            value={i <= step ? 100 : 0}
            className="gap-0 [&_[data-slot=progress-track]]:h-space-1 [&_[data-slot=progress-track]]:rounded-(--radius-none) [&_[data-slot=progress-track]]:bg-line [&_[data-slot=progress-indicator]]:bg-gulf"
          />
        ))}
      </div>
      <div className="text-[13px] text-ink-muted">{label}</div>
    </div>
  );
}
