# Mawja Swim Club

نادي موجة للسباحة. A phone-first site where parents enroll their children (ages 4–14) in swim classes. This system is taken from the approved `design-reference.html`, `HANDOFF.md`, `app/globals.css` and the 15 components in `components/`. Values here match the code exactly. Change nothing (text, prices, colours, steps) without the owner's say-so.

## The idea

A pool seen from above: white water-clear surfaces, a strong water blue, and lane ropes (alternating yellow and white floats) as the one decorative motif. The tone is calm and trustworthy for busy parents, with one happy green moment when the family discount kicks in.

## Content fundamentals

- **Arabic first.** Arabic (RTL) is the default; English (LTR) is a toggle. Arabic copy is friendly Gulf dialect: "سجّل عيالك", "الاسم والعمر بس", "ما انخصم شي من حسابك". English copy is plain and short: "Add your children", "Just name and age."
- **One question per screen** as the title: "اختر الموسم / Choose a season", "اختر الموعد / Pick a time".
- **Errors say what happened, that nothing was lost, and what to do:** "Payment didn't go through. You were not charged. Try again or pick another method."
- **Money:** three decimals, Kuwaiti dinar. Arabic "45.000 د.ك", English "KWD 45.000".
- **Emoji** only in the RewardToast (🎁 tease, 🎉 reward). Status icons are text symbols: ☀︎ ☾ ⚠︎ ✕.
- **Sentence case**, no exclamation marks except the one earned on "You're enrolled!".
- All strings live in the `T` object in `design-reference.html`; copy them exactly.

## The journey

Seasons → Pick (period, shift, group) → Enroll (children) → Discount → Pay → Confirmation. Five numbered steps shown by StepProgress, then the confirmation screen. Every screen has a header (back button, logo + club name, LanguageToggle), a scrolling body, and a footer with one PrimaryButton.

## Visual foundations

- **Colour.** `surface` white app on a `page` blue-grey background. `ink` for text, `muted` for secondary text, `line` for every border. `water` is the brand and the action colour: buttons, selection, progress. `deep` carries prices and the registration number. `reward` green means money saved or success, and nothing else. `few` orange means "hurry, 3 spots or fewer". Greys (`full`, `full-card`) mean not available. `error` red only for errors.
- **The app is always light.** Only `page` and `caption` (outside the phone frame) follow dark mode.
- **Type.** One family, IBM Plex Sans Arabic (Google Fonts, 400/500/600/700) for both scripts. Bold (700) for titles, card names, prices and the main button; 600 for controls and badges; 400 for reading text. Nothing smaller than 12px (badges); reading text 13px and up; inputs 16px.
- **Shape.** Big soft rounded corners: cards `radius-xl` (18px), buttons and rows `radius-lg` (16px), alerts and the pool tile `radius-md` (14px), inputs `radius-input` (12px), chips and badges `radius-pill`.
- **Depth.** Flat. Borders, not shadows. The only shadows are `shadow-thumb` on the ShiftToggle and `shadow-phone` on the laptop frame.
- **Spacing.** Screen gutter `space-18`; card padding `space-12`; cards stacked `space-10` apart; chips `space-8` apart.
- **Layout.** Phone-first, 390px. On a laptop the app sits in a centred phone frame (`radius-phone`, 10px `ink` border, `shadow-phone`) with a 13px caption underneath; under 520px wide the app fills the screen and the frame and caption disappear.
- **Motion.** Only a 1.2s skeleton shimmer while seasons load and a 0.8s spinner while paying; both stop under reduced motion.
- **States.** Selected = `water` (2px border on `water-light`, or a `water` fill). Disabled = `disabled` fill. Full = grey card with the reason and a way out ("Try the same group in the evening").

## Iconography and imagery

- **Logo:** a 28px `water` tile (`radius-sm`) with a white check. No wordmark file: the club name is set in the type, bold 16px, beside the tile.
- **Pool tile:** an 84px top-down pool with a season gradient (`pool-1a/1b` winter, `pool-2a/2b` spring, `pool-3a/3b` summer), three lane ropes of yellow (`lane-yellow`) and white floats, and two faint wave lines. Used only on SeasonCard.
- **Confirmation check:** a green disc on `reward-bg`, ringed with 18 floats alternating `water` and `lane-yellow`.
- Icons are inline strokes (chevron, check) at 2.2–3px stroke with round caps; direction icons carry the `flip` class so they mirror in RTL.

## Components

The 15 names below are the contract (one file each in `components/`, reused everywhere): StepProgress, LanguageToggle, SeasonCard, StatusBadge, PeriodChip, ShiftToggle, GroupCard, ChildCounter, ChildForm, RewardToast, PriceSummary, PaymentMethod, PrimaryButton, ErrorAlert, ConfirmationCard. Each is built on shadcn/ui (Card, Badge, ToggleGroup, Button, Input, Label, Alert, RadioGroup, Separator) with the Mawja tokens mapped onto shadcn's variables in `app/globals.css` (`--primary` = `water`, `--secondary` = `water-light`, `--muted` = `soft`, `--destructive` = `error`, `--border` = `line`, `--input` = `input-border`, `--radius` = 0.75rem).

The previews here are static HTML renditions styled by `components/bundle.css`, copied from `design-reference.html`. They are not the live React components.

## Sample data (fake, from the reference)

Winter 45.000 KWD, Spring 40.000 KWD, Summer opens 1 April. Periods Dec–Jan, Jan–Feb. Groups Minnows 4–6, Dolphins 7–9, Sharks 10–14 on Sun & Tue. Morning 9:00 / 10:00 / 11:00 (5 / 0 / 8 spots), evening 4:30 / 5:30 / 6:30 (6 / 3 / 9). Family discount 10% for 2 children, 15% for 3+. Payment is fake: KNET, card, Apple Pay.

## Not synced

- Font: IBM Plex Sans Arabic is loaded from Google Fonts (no font files in the repository).
- Contrast kept from the approved design and flagged: `reward` on `reward-bg` (3.8:1), `full-fg` on `full` (3.9:1) at 12px badge size, and `full-card-ink` on `full-card` (2.9:1).
- The React components are not bundled; previews are static.
