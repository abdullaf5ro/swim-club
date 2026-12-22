import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PaymentState } from "@/lib/supabase";

const styles: Record<PaymentState, string> = {
  pending: "bg-surface-sunken text-ink-muted", // gray
  awaiting_payment: "bg-gulf-soft text-gulf", // blue
  paid: "bg-success-soft text-success", // green
  failed: "bg-danger-soft text-danger", // red
  expired: "bg-warning-soft text-warning", // orange
};

/** One colour per payment state. */
export default function PaymentStatusBadge({ status, children }: { status: PaymentState; children: React.ReactNode }) {
  return (
    <Badge
      data-status={status}
      className={cn("h-auto rounded-(--radius-xs) px-space-2 py-0.5 text-[13px] font-medium", styles[status])}
    >
      {children}
    </Badge>
  );
}
