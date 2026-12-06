# ConfirmationCard

The success screen after paying, with the registration number to show at the club.

- A 120px green check: `reward` disc on `reward-bg`, ringed with 18 dots alternating `water` and `lane-yellow`.
- Title in `title-done` ("تم التسجيل بنجاح / You're enrolled!"), subtitle in `muted`, then the number pill (`ref` style, `deep` on `water-light`) like "SW-24817".
- A box listing each child with group and time, then "المبلغ المدفوع / Amount paid" in the `total` style; a note with season, period and days under it.
- The footer holds the ghost PrimaryButton "سجّل طفل آخر".
- Props: `title`, `subtitle`, `refLabel`, `refNo`, `kids`, `paidLabel`, `paid`, `note`. Built on shadcn Card.
