import { Button } from "@/components/ui/button";

type Props = {
  /** Text of the other language: "English" or "عربي" */
  label: string;
  onToggle: () => void;
};

/** عربي / English switch. */
export default function LanguageToggle({ label, onToggle }: Props) {
  return (
    <Button
      variant="outline"
      onClick={onToggle}
      className="h-(--control-s) rounded-(--radius-pill) border-line-strong bg-surface-raised px-space-3 text-[13px] font-semibold text-gulf hover:bg-gulf-soft hover:text-gulf"
    >
      {label}
    </Button>
  );
}
