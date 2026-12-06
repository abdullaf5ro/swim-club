# ShiftToggle

A two-way segmented switch between morning and evening classes.

- Track in `soft`, `radius-md`, `space-4` padding; the selected half is a `surface` thumb with `shadow-thumb` and `ink` text, the other half `muted`.
- Labels: "☀︎ صباحي" / "☾ مسائي", "☀︎ Morning" / "☾ Evening". Morning is the default.
- Switching to a shift where the chosen group is full clears the group choice.
- Props: `value` ("m" | "e"), `morning`, `evening`, `onChange`. Built on shadcn ToggleGroup.
