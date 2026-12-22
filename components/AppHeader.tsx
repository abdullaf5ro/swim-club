import { Check, ChevronRight } from "lucide-react";
import LanguageToggle from "@/components/LanguageToggle";
import StepProgress from "@/components/StepProgress";
import type { Texts } from "@/lib/data";

type Props = {
  t: Texts;
  /** 0 to 4 shows the progress bar; leave out to hide it */
  step?: number;
  onBack?: () => void;
  onToggleLang: () => void;
  /** extra control shown before the language switch */
  children?: React.ReactNode;
};

/** Top bar of the phone: back, club name, language switch, step progress. */
export default function AppHeader({ t, step, onBack, onToggleLang, children }: Props) {
  return (
    <div className="grid gap-space-2 border-b border-line px-space-4 pb-space-2 pt-space-3">
      <div className="flex items-center gap-space-2">
        {onBack && (
          <button
            type="button"
            aria-label="back"
            onClick={onBack}
            className="grid size-(--control-s) cursor-pointer place-items-center rounded-(--radius-pill) border border-line-strong bg-surface-raised hover:bg-gulf-soft"
          >
            <ChevronRight className="flip size-(--icon-m) text-ink" strokeWidth={2} strokeLinecap="square" strokeLinejoin="miter" />
          </button>
        )}
        <div className="flex flex-1 items-center gap-space-2 overflow-hidden whitespace-nowrap font-display text-base font-bold">
          <span className="grid size-7 place-items-center rounded-(--radius-xs) bg-gulf">
            <Check className="size-[18px] text-on-gulf" strokeWidth={3} strokeLinecap="square" strokeLinejoin="miter" />
          </span>
          {t.club}
        </div>
        {children}
        <LanguageToggle label={t.sw} onToggle={onToggleLang} />
      </div>
      {step !== undefined && <StepProgress step={step} label={`${t.stepOf(step + 1)} · ${t.names[step]}`} />}
    </div>
  );
}
