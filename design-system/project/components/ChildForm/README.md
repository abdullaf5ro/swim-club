# ChildForm

Name, age and an optional health note for one child.

- Card (`radius-xl`) titled "الطفل 1 / Child 1". Age and name share a row (1 : 2), the health note takes the full width.
- Inputs: 16px text, `input-border`, `radius-input`, 11px × 12px padding. Labels in the `label` style, `muted`.
- Name is required. On Next with a missing name the field turns `error` on `error-bg` and an ErrorAlert "اكتب اسم كل طفل / Please add each child’s name" appears; typing a name clears the red.
- Placeholders: "اسم الطفل", "6", "مثلاً: ربو، حساسية" / "Child's name", "6", "e.g. asthma, allergy".
- Props: `index`, `child`, `showError`, `labels`, `onChange`. Built on shadcn Input + Label.
