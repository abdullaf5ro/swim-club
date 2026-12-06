Build the Mawja Swim Club website as a real Next.js app in this folder (the one that contains CLAUDE.md). Follow CLAUDE.md and HANDOFF.md, and use design-reference.html as the source of truth.

Who is it for, on what device?
Busy parents in Kuwait enrolling their kids (ages 4–14) in swim classes, mostly on their phones. Arabic (RTL) first, with an English toggle. On a laptop, show the app inside a centred 390px phone frame.

Which pieces become components?
Set up Next.js (App Router, TypeScript, Tailwind) and shadcn/ui first. Then build these 15 named components, one file each in components/, using shadcn/ui underneath (see the table in HANDOFF.md): StepProgress, LanguageToggle, SeasonCard, StatusBadge, PeriodChip, ShiftToggle, GroupCard, ChildCounter, ChildForm, RewardToast, PriceSummary, PaymentMethod, PrimaryButton, ErrorAlert, ConfirmationCard. Reuse them everywhere; never copy-paste the same UI.

Which journey must it keep?
Seasons → Pick (period, shift, group) → Enroll children → Discount → Pay → Confirmation, with the same text, prices, colours, states and sample data as design-reference.html. Include the fix from user testing: on the Pick screen, show "Pick a group to continue" / "اختر مجموعة عشان تكمل" above the disabled Next button, and hide it once a group is picked.

What does "done" mean?
npm run build passes with no errors; I can click the whole journey on a phone-size screen in Arabic and English; changing SeasonCard once changes every season card. No database, login, real payments, Git or GitHub.

Work in small steps. If create-next-app refuses because the folder is not empty, create the app in a temporary subfolder and move it up, keeping CLAUDE.md, HANDOFF.md and design-reference.html. When you finish, list every component you made and which shadcn parts it uses, then run npm run dev and give me the localhost link.
