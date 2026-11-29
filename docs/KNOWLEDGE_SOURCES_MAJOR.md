# Major Arcana knowledge provenance

Created 2026-11-28. Scope: `src/data/cards-major.json`, all 22 Major Arcana; Strength VIII and Justice XI match the owner-provided images.

## Evidence reviewed

- `asset-manifest.json`: major-00 through major-21, owner-provided filenames, image identity, optimized paths, and `unverified-owner-provided` license status.
- `docs/evidence/contact-major.jpg`: visually inspected the actual composite, including numbering and each card's scene. `symbolism.image` describes observable picture details, not inferred psychological facts.
- [A. E. Waite, The Pictorial Key to the Tarot, Part II](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_2): primary text on the Major Trumps and their inner symbolism; read the complete card sequence. [The volume title and publication record](https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot) identify the transcribed edition as a 1922 reprint and first publication as 1910. Sources are linked at record level; the page contains each named card.

## Editorial boundaries

All English prose and Chinese translations in the JSON are newly written. No modern guidebook, commercial interpretation database, or third-party translation was copied. The narrative stories combine visible image details with an explicitly signposted modern reflective interpretation. `symbolism.traditional` gives short historical associations informed by Waite, not an exhaustive description of all tarot schools. `symbolism.reflection` explicitly says “Modern reflection” / “现代反思”.

Both orientations' keywords, general, love, career, personalGrowth, advice, reflection questions, and themes are original modern editorial material. They are prompts for agency and inquiry rather than forecasts, diagnostic claims, statements about another person's hidden feelings, or translations of Waite's divinatory lists. Reversal is explored as obstruction, excess, internalization, a need for adjustment, or an emerging correction; it does not simply negate the upright meaning. Death explicitly does not predict literal death. Tower explicitly does not promise inevitable disaster or require suffering for growth.

`element` uses a conventional modern Western tarot correspondence for organization: Fool/Magician/Lovers/Justice/Star = air; Priestess/Chariot/Hanged Man/Death/Moon = water; Emperor/Strength/Wheel/Temperance/Tower/Sun/Judgement = fire; Empress/Hierophant/Hermit/Devil/World = earth. These are editorial grouping choices, not claims derived from Waite's Part II or empirically measured attributes. Correspondence systems differ.

The visual source links point to the actual owner-supplied optimized artwork paths recorded in the manifest. The source title preserves the qualification that exact scan rights are unverified. Historical publication status does not establish the provenance or rights of these particular colored scans. No source URL or rights grant was invented.

## Validation

22 unique records in rank order 0–21; story lengths 60–68 English words. Each has two distinct symbol analyses, three bilingual keywords per orientation, five bilingual contextual meaning fields per orientation, and two bilingual reflection questions. All 44 general meanings are distinct. JSON parses successfully. Every local visual-source path exists under `public/`; all records use the requested `/assets/variants/major-NN/standard.webp` display path contract.
