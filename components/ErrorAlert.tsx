import { Alert } from "@/components/ui/alert";

type Props = {
  /** "⚠︎" for missing name, "✕" for failed payment */
  icon: string;
  children: React.ReactNode;
};

/** Red alert: payment failed / missing child name. */
export default function ErrorAlert({ icon, children }: Props) {
  return (
    <Alert
      variant="destructive"
      className="mb-space-4 flex gap-space-2 rounded-(--radius-none) border-0 bg-danger-soft px-space-4 py-space-3 text-start text-[15px] text-danger"
    >
      <span aria-hidden="true">{icon}</span>
      <span>{children}</span>
    </Alert>
  );
}
