# GroupCard

An age group at one time slot, with how many spots are left.

- Same card shape as SeasonCard without the picture: name (`card-title`), time (`meta`), StatusBadge.
- Selected: 2px `water` border on `water-light` with a round `water` check.
- Full (0 of 12 left): grey `full-card`, a "ممتلئ" badge, the reason "القروب ممتلئ (12 من 12)" and a ghost button "جرّب نفس القروب في الشفت المسائي" that switches to the evening and picks the same group.
- Groups: البراعم 4–6 / Minnows, الأشبال 7–9 / Dolphins, المتقدمين 10–14 / Sharks. Morning 9:00 / 10:00 / 11:00 with 5 / 0 / 8 left; evening 4:30 / 5:30 / 6:30 with 6 / 3 / 9.
- Props: `name`, `time`, `spotsLeft`, `selected`, `labels`, `onSelect`, `onTryOther?`.
