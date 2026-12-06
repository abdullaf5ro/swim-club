import { Alert } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

type Props = {
  /** "reward" = green (discount earned), "tease" = light blue (add a child to save) */
  tone: "reward" | "tease";
  /** bigger version used on the Discount screen */
  big?: boolean;
  children: React.ReactNode;
};

/** Family discount banner. */
export default function RewardToast({ tone, big, children }: Props) {
  return (
    <Alert
      role="status"
      className={cn(
        "flex items-center gap-space-2 rounded-(--radius-none) border-0 px-space-4 py-space-3 text-start text-[15px]",
        tone === "reward" ? "bg-success-soft font-semibold text-success" : "bg-gulf-soft font-medium text-gulf",
        big && "p-space-4 text-[17px]"
      )}
    >
      {children}
    </Alert>
  );
}
