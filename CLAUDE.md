# Mawja Swim Club — project rules

Read this file and HANDOFF.md before every task. If something is not written here, in HANDOFF.md, or in design-reference.html, ask me. Do not guess.

## What this is
A phone-first website where parents enroll their kids (ages 4–14) in swim classes at Mawja Swim Club.
Arabic (RTL) is the default language, with an English toggle (LTR).
`design-reference.html` is the approved design. It is the source of truth for layout, text, colours, data and behaviour.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- shadcn/ui for the UI building blocks (class requirement)
- Deploy: Vercel production

## Hard rules (never break)
- Bookings live in Supabase and are paid through UPayments **sandbox** (test cards only, no real money). Customers have no login; only `/admin` does.
- Only edge functions may change `payment_status`, always through `set_payment_status()`. The return page never changes it.
- The browser sends only the booking ID to `initiate-payment`. The amount comes from the `services` table.
- Git and GitHub are allowed. Never commit secrets (.env files, API keys). One change per commit with a clear message.
- Keep the 5-step journey exactly: Seasons → Pick (period, shift, group) → Enroll (children) → Discount → Pay → Confirmation.
- Use the component names in HANDOFF.md. One component per file in `components/`. Reuse them; do not copy-paste the same UI twice.
- Do not change text, prices, colours or steps unless I ask.
- Do not install extra libraries beyond Next.js, Tailwind, shadcn/ui and `@supabase/supabase-js` unless I approve.

## How to work with me
- Small steps. After every change, tell me in plain words: which files you changed, what you changed, and how I can check it in the browser.
- If you are not sure about something, say "I'm not sure" and ask. Never invent features, data or file names.
- Before saying "done", run `npm run build` and fix every error.
- Keep the app running with `npm run dev` on http://localhost:3000 so I can click through it.

## Definition of done
1. `npm run build` passes with no errors.
2. I can click the whole journey on a phone-size screen in Arabic and English: season → period, shift, group → children → discount → pay → confirmation.
3. Every named component exists and is reused (changing SeasonCard once changes every season card).
4. Deployed to Vercel production and the short `name.vercel.app` link opens on a phone with no login.
