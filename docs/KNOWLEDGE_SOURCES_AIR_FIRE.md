# Air / Fire knowledge notes

The 28 entries in `src/data/cards-air-fire.json` are original bilingual learning copy, written for introspection rather than forecasts. English stories contain 49–55 words. Both orientations have three keywords and a distinct sentence for general context, relationships, work, personal growth and advice. Every card has two observed symbols and two reflection questions.

## Verified source and scope

- A. E. Waite, *The Pictorial Key to the Tarot*, first published 1910, [Part III, The Outer Method of the Oracles](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_3). The Wikisource transcription consulted displays the 1922 reprint; its title pages state first publication in 1910. Wands are in Part III §2, followed by Cups, Swords and Pentacles. Read and verified on 2026-11-28.
- The [Wikisource title page](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot) credits Pamela Colman Smith's designs. It is not treated as evidence that every contemporary psychological association originated with Waite.
- Owner-provided artwork: directly viewed `/Users/mingyi/Projects/tarot/docs/evidence/contact-B.jpg` and `contact-Q.jpg` using the image viewer. Mapping follows `asset-manifest.json`: B1–B14 are Swords; Q1–Q14 are Wands. Court order is Page (11), Knight (12), Queen (13), King (14). Original file extensions vary and are preserved in the manifest.

## Editorial distinctions

`story` describes the actual supplied RWS-derived image and identifies a modern reflection where appropriate. Each symbol separates `image` (observed detail), `traditional` (a narrowly attributed Waite statement, or a clearly labeled visual observation when no historical explanation was verified), and `reflection` (original modern application). No claim is made that Waite decoded the Queen of Wands' cat or sunflower, the Ten of Swords' bright horizon, or the boat's swords as emotional baggage. Waite's uncertainty about Seven of Swords is retained, as is his unusually positive treatment of both orientations of Four of Wands.

All upright/reversed application fields and questions are original editorial interpretations. They are not presented as literal translations of Waite's fortune-telling lists. Historical language about complexion, sex roles, disease, fatality and categorical accusations has not been imported into modern advice. Air for Swords and Fire for Wands are the application's modern organizing correspondences; they are not attributed to the consulted Part III entries.

Each card includes a primary-source URL and an actual card-image URL. The latter is visual evidence, not an external scholarly citation. No modern commercial guidebook has been copied or used as an unverified reference.

## Validation

The generation check confirmed 28 unique IDs; exact manifest suit/rank/name agreement; two complete bilingual symbols and questions per card; three bilingual keywords per orientation; complete bilingual meaning fields; and 49–55 English words per story. All card objects use the requested schema and `/assets/variants/{id}/standard.webp` paths. The authoring helper is isolated under `work/`; no application, UI, git or build files were changed by this content task.
