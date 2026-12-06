# LanguageToggle

Switches the whole app between Arabic (RTL, default) and English (LTR).

- An outline pill (`radius-pill`, `line` border) with 13px semibold text in `water`.
- The label always shows the *other* language, written in that language: "English" when in Arabic, "عربي" when in English.
- Switching flips `dir` and `lang` on the app; direction icons use the `flip` class so arrows mirror in RTL.
- Props: `label`, `onToggle`. Built on shadcn Button (outline).
