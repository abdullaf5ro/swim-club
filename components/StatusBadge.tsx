import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type Status = "open" | "few" | "full";

const styles: Record<Status, string> = {
  open: "bg-success-soft text-success", // Available / X spots left
  few: "bg-warning-soft text-warning", // 3 spots or fewer
  full: "bg-surface-sunken text-ink", // Full / Opens 1 April (neutral)
};

/** Available / X spots left / Full / Opens 1 April */
export default function StatusBadge({ status, children }: { status: Status; children: React.ReactNode }) {
  return (
    <Badge className={cn("h-auto rounded-(--radius-xs) px-space-2 py-0.5 text-[13px] font-medium", styles[status])}>
      {children}
    </Badge>
  );
}
