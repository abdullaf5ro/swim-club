# PrimaryButton

The big full-width button fixed in the footer of every screen; exactly one per screen.

- `primary`: `water` fill, white 17px bold, `radius-lg`, 16px padding. Labels: "التالي / Next", "كمّل للدفع / Continue to payment", "ادفع 81.000 د.ك / Pay KWD 81.000".
- Disabled: `disabled` fill. On Pick it stays disabled until a group is chosen, with the note "اختر مجموعة عشان تكمل / Pick a group to continue" above it.
- `loading`: a white spinner and "جاري الدفع... / Paying..." for 1.5 s.
- `ghost` (`look="ghost"`): white with a `line` border, 16px semibold — "سجّل طفل آخر / Enroll another child".
- Props: `look`, `loading`, plus Button props. Built on shadcn Button.
