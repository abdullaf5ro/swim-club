# ErrorAlert

A red message for something that went wrong and what to do next.

- `error-ink` on `error-bg`, `radius-md`, 12 × 14px padding, an icon then the text.
- Uses: missing child name ("⚠︎ اكتب اسم كل طفل"), and a failed payment ("✕ ما تم الدفع، وما انخصم شي من حسابك. جرّب مرة ثانية أو اختر طريقة ثانية." / "Payment didn't go through. You were not charged. Try again or pick another method.").
- Always say what happened, that nothing was lost, and the next step.
- Props: `icon`, `children`. Built on shadcn Alert (destructive).
