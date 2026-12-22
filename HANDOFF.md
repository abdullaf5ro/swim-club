# Handoff: Mawja Swim Club design → Next.js

The approved design is `design-reference.html` in this folder (open it in a browser to click it).
This file explains it so nothing gets forgotten.

## Brand and look
- Name: "نادي موجة للسباحة" / "Mawja Swim Club"
- Font: IBM Plex Sans Arabic (Google Fonts), weights 400/500/600/700
- Colours: ink #0d2238, muted #5b7088, line #dde6ef, water blue #0a6fd6, light blue #e7f1fc, deep blue #073c75, reward green #12924f on #e8f7ef, error red #c62828 on #fdecec, full/disabled grey #eceff3 / #6b7785
- Phone-first. On a laptop, show the app inside a centred phone frame (390px wide) with a small caption under it. On a phone, the app fills the screen.
- Big rounded cards (radius ~18px), big blue button fixed at the bottom of each screen.

## The journey (5 steps + confirmation)
1. **Seasons**: short loading skeleton, then 3 season cards. Winter (45 KWD per child) and Spring (40 KWD) are open; Summer is greyed out with "Opens 1 April".
2. **Pick**: Period chips (Dec–Jan, Jan–Feb), Shift toggle (Morning / Evening), and 3 groups: Minnows 4–6, Dolphins 7–9, Sharks 10–14. Days: Sun & Tue.
   - Morning times 9:00 / 10:00 / 11:00, spots left 5 / 0 / 8. Evening 4:30 / 5:30 / 6:30, spots left 6 / 3 / 9.
   - A full group is greyed with "This group is full (12 of 12)" and a button "Try the same group in the evening".
   - 3 spots or fewer shows an orange badge.
   - **Stranger-tap fix:** the Next button is disabled until a group is picked. Show the hint "Pick a group to continue" / "اختر مجموعة عشان تكمل" above it, and hide it once a group is picked.
3. **Enroll**: counter for how many children (1–6). For each child: name (required), age, health note (optional). If a name is missing, show the error "Please add each child's name" and a red field. A banner at the bottom teases the family discount.
4. **Discount**: family discount 10% for 2 children, 15% for 3 or more. Show the saved amount, subtotal, discount line in green, total with old price struck through.
5. **Pay** (`/booking/[id]`): "Continue to payment" saves the booking, then this page shows the total, a status badge and "Pay {total}". The customer pays on the UPayments page (KNET or card is chosen there, so `PaymentMethod` is no longer shown) and comes back here.
6. **Confirmation** (same page): appears by itself once the webhook marks the booking `paid`: green check, registration number, each child, amount paid, "Enroll another child".

`/admin`: sign in, live totals (`PaymentsSummary`), list of bookings with a colour per payment state and the payment history of each one, and a table of all transactions (`TransactionsTable`).

Money format: 3 decimals, "45.000 د.ك" in Arabic, "KWD 45.000" in English.
All Arabic and English text is in the `T` object inside design-reference.html. Copy it exactly.

## Named components → shadcn/ui
| Our name | What it is | Built with shadcn |
|---|---|---|
| StepProgress | 5-step bar + "Step X of 5" | Progress (or simple bars) |
| LanguageToggle | عربي / English switch | Button (outline) |
| SeasonCard | season card with pool picture, dates, price | Card |
| StatusBadge | Available / X spots left / Full / Opens 1 April | Badge |
| PeriodChip | period choice chips | ToggleGroup |
| ShiftToggle | Morning / Evening | ToggleGroup or Tabs |
| GroupCard | group with time and StatusBadge, full = grey | Card |
| ChildCounter | − / + how many children | Button |
| ChildForm | name, age, health note | Input + Label |
| RewardToast | family discount banner | Alert (green) |
| PriceSummary | subtotal, discount, total | Card + Separator |
| PaymentMethod | KNET / card / Apple Pay | RadioGroup |
| PrimaryButton | big blue bottom button | Button |
| ErrorAlert | payment failed / missing name | Alert (destructive) |
| ConfirmationCard | success screen with registration no. | Card |

## Out of scope
Customer accounts, real money, refunds.
