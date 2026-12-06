import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = Omit<React.ComponentProps<typeof Button>, "variant"> & {
  /** "primary" = big pace-red bottom button (the one red element), "ghost" = white outlined pill */
  look?: "primary" | "ghost";
  /** shows the spinner (used while "Paying...") */
  loading?: boolean;
};

/** Big pace-red button at the bottom of each screen (and its white "ghost" twin). */
export default function PrimaryButton({ look = "primary", loading, className, children, ...props }: Props) {
  return (
    <Button
      {...props}
      className={cn(
        "h-auto w-full whitespace-normal rounded-(--radius-pill) font-bold",
        look === "primary"
          ? "min-h-(--control-l) border-0 bg-pace px-space-5 py-space-3 text-[17px] text-on-pace hover:bg-pace-hover disabled:bg-disabled-fill disabled:text-disabled-ink disabled:opacity-100"
          : "min-h-(--control-m) border border-line-strong bg-surface-raised px-space-5 py-space-2 text-base font-semibold text-ink hover:bg-gulf-soft",
        className
      )}
    >
      {loading && (
        <span className="inline-block size-(--icon-m) animate-spin rounded-(--radius-pill) border-[3px] border-on-pace/40 border-t-on-pace align-middle motion-reduce:animate-none" />
      )}
      {children}
    </Button>
  );
}
