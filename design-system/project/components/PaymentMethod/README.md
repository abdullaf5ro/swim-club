# PaymentMethod

Choose how to pay: KNET (default), credit card or Apple Pay. Payment is fake.

- One bordered row per method (`radius-lg`): a 42 × 28 logo chip (`knet`, `ink`, black), the name, and a radio dot at the end.
- Selected: border and filled dot in `reward` with a white check. Unselected dot: 2px `input-border` ring.
- Props: `value` ("knet" | "card" | "apple"), `cardLabel`, `onChange`. Built on shadcn RadioGroup.
