> Active branch: `design/static-silver` uses the supplied static damask and silver-gray theme; see [STATIC_SILVER.md](STATIC_SILVER.md). The astral gold implementation described below remains intact on `main`. Reading functionality is unchanged.

# Implemented product — v3 MVP

The primary experience is Home → reading type and optional question → intention → shuffle → choose hidden cards → reveal → local interpretation → explicit save → history. Six structured spreads: single; past/present/possible direction; situation/challenge/advice; love; career; stable daily tarot. Three-card spreads use distinct position meanings and holistic synthesis. Free-text questions remain local intentions; only unambiguous category keywords affect general readings.

All78 cards have unique bilingual stories, observed image symbols, traditional and modern interpretations, upright/reversed keywords and general/love/career/growth/advice meanings, reflection questions and references. Encyclopedia searches both languages and keywords, filters by suit and links full card knowledge. A knowledge orientation toggle does not change drawn orientation. Favorites persist across reload.

History stores completed snapshots with actual cards, orientations, positions, question and both-language interpretation. It sorts, reopens without drawing, confirms single/bulk deletion and offers plain-text copying. Settings control language, animations, motion preference and background pause; preference reset preserves history and favorites; confirmed product reset leaves lab drafts untouched. Audio assets and an audio control are absent because no final audio was supplied.

The fixed deck supports all78 hidden positions with responsive pagination. Reveal can be skipped, resumed after interruption, retried after image errors, or continued with text. Double activation is guarded synchronously. Daily sessions are separate from saved history and keyed by local date. Cancelled sessions can be restarted; saved records remain intact.

Owner atmosphere is exact and independent of lab storage. Core logic works without WebGL, with reduced motion, keyboard and touch. Desktop, tablet and mobile use original aspect ratios and contained art. No accounts, paid AI, OAuth, cloud, payments, subscriptions, remote repository or public deployment are part of this MVP. Evidence and remaining limitations are in MVP_REPORT.md.
