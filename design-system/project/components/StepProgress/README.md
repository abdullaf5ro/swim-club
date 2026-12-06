# StepProgress

Shows where the parent is in the 5-step journey: five bars and the line "Step X of 5 · Name".

- Five equal segments (`line`), filled up to and including the current step in `water`, 5px tall, `radius-bar`, gap `space-4`.
- The label under it is the `label` style in `muted`. Step names: المواسم، الاختيار، التسجيل، الخصم، الدفع / Seasons, Pick, Enroll, Discount, Pay.
- Hidden on the confirmation screen.
- Props: `step` (0–4), `label` (the full text, already translated).
- Built with simple bars (shadcn Progress was the suggested base).
