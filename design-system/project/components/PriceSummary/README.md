# PriceSummary

The order: a line per child, subtotal, family discount and total.

- Bordered box (`radius-xl`, 14px padding), lines in 15px with amounts that never wrap.
- Discount line in `reward`, semibold, with a minus sign. Total in the `total` style above a dashed `line`, with the old price struck through in `muted` when a discount applies.
- Money: three decimals; "45.000 د.ك" in Arabic, "KWD 45.000" in English.
- `compact` (Pay screen): only discount and total, no rule.
- Props: `lines`, `totalLabel`, `total`, `oldTotal?`, `compact?`, `children?`. Built on shadcn Card + Separator.
