# StatusBadge

A small pill that says whether a season or group can be booked.

- `open`: `reward` on `reward-bg` — "متوفر / Available" or "باقي N أماكن / N spots left" (4 or more).
- `few`: `few` on `few-bg` — 3 spots or fewer.
- `full`: `full-fg` on `full` — "ممتلئ / Full", "يفتح التسجيل 1 أبريل / Opens 1 April".
- 12px semibold, `radius-pill`. Colour always matches meaning; never decorative.
- Contrast note: the open and full pairs are under 4.5:1 at 12px (kept from the approved design).
- Props: `status`, `children`. Built on shadcn Badge.
