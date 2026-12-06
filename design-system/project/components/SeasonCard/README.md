# SeasonCard

A season the parent can choose: pool picture, name, dates and days, a StatusBadge, and the price per child.

- Card: `radius-xl`, `line` border, padding `space-12`, a 84px pool tile (`radius-md`) drawn with the lane-rope pattern and the season's pool gradient (`pool-1a/1b`, `pool-2a/2b`, `pool-3a/3b`).
- Open: a button; hover turns the border `water`. Price in the `price` style in `deep`, "للطفل / per child" in `meta`.
- Not open (Summer): a plain card in `full-card`, no price, grey badge "يفتح التسجيل 1 أبريل / Opens 1 April".
- Sample data: Winter 45.000 KWD (6 Dec – 28 Feb), Spring 40.000 KWD (7 Mar – 30 May), Summer (Jun – Aug) closed. Days: Sun & Tue.
- Props: `index` (picks the gradient), `title`, `meta`, `open`, `badge`, `price?`, `perKid?`, `onSelect?`.
