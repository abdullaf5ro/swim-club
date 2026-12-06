# RewardToast

The family discount message: a tease before it applies, a reward once it does.

- `reward`: `reward-ink` on `reward-bg`, semibold — "🎉 خصم العائلة 10% انضاف لك".
- `tease`: `deep` on `tease`, medium — "🎁 أضف طفل ثاني ووفّر 10%".
- `big` (Discount screen headline): 17px with 16px padding — "🎉 وفّرت 9.000 د.ك بخصم العائلة 10%".
- Rules: 10% for 2 children, 15% for 3 or more. Sits in the footer above the PrimaryButton on the Enroll step.
- Props: `tone`, `big?`, `children`. Built on shadcn Alert.
