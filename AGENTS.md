# Tarot — durable engineering instructions

## Active branch directive
Owner explicitly authorized GitHub push and a separate static silver design branch. `main` preserves the complete astral gold MVP at 0c3edc83ba3f40c354ff8997eb9370e685c83e52. Repository is private lmy666888/tarot. On design/static-silver, use the supplied original damask as a static background, silver-gray text and the original back/reading ornament. Do not mount the product AtmosphereEngine. Preserve all reading functions, card art, source assets and the independent Design Lab. This branch directive overrides the older product atmosphere/art constraints below; it does not authorize public deployment.

## Scope and authority
The latest Owner Directive docs/MVP_MASTER_V3.txt overrides previous milestone order and per-stage approval stops. Complete the entire functional MVP continuously: product pages, 78-card bilingual knowledge, local interpretation, secure drawing, state/persistence, shuffle/reveal/VFX, encyclopedia, history, favorites, settings, responsive/accessibility/performance tests. Preserve M0–M1.1 history and working code. No approval between internal steps. Separately authorize actual costs/paid AI, public deployment, remote repo, commercial release, unknown-license new external assets, other-project changes, destructive work or a major unsafe blocker. Default product atmosphere is exact docs/config/owner-atmosphere-v1.json, separate from lab drafts. Keep service local127.0.0.1:4317 for handoff. Final style is Gilded Astral Gothic; The Arcana is provisional configured branding.

## Isolation
Only modify this independent repository /Users/mingyi/Projects/tarot. Never modify sibling snowmate, vibelearning-ai or other projects. Independent Git, dependencies, environment, server and deployment. No remote repository, public deployment or paid API calls without separate Owner authorization. No secrets in source or browser bundles. Do not use any sibling node_modules, virtualenv, browser installation or assets.

## Assets
Use all 78 verified RWS faces and the three Owner decorative assets. Do not infer suits from prefixes. pentacles-10 is V10.JPG; cups-10 is S10.JPG. Strength VIII and Justice XI. Read asset-manifest.json. Never overwrite, delete, move or alter source files in Downloads or assets/originals. Check SHA-256 before processing. Do not stretch, crop titles/numerals/symbols, recolor, generatively redraw, invent details, upscale as fake HD, download substitutes or silently ignore incomplete assets. Stop affected processing on missing assets. Upright/reversed share an image; rotate in the display plane separately from 3D Y flipping.

## Art and experience
Medieval Gothic, illuminated manuscripts, antique gold, celestial depth; no SaaS dashboards, white rounded-card templates, neon purple, cartoon cards, emoji primary symbols or excessive glass. Preserve original background, back and decoration. Existing background is gray damask and back is light ivory: preserve their fidelity in the implemented product. Brand remains provisional. Blackletter for headings only, readable serif body and compatible Chinese serif, illuminated drop caps. Verify font licenses before use.

## Architecture
Separate UI, data, random engine, animation, themes and AI provider. Prefer CSS 3D + Canvas before Three.js/WebGL. Core reading must work without WebGL. Crypto rejection sampling + Fisher–Yates; no repeated cards; independent 50/50 orientation; immutable results; rerenders and animation never draw again. Explicit state machine prevents double clicks, invalid transitions, repeated reveals and stale effects. Five configurable elemental themes share renderer. See architecture/animation specs.

## Later features and safety
All 78 cards need substantive bilingual knowledge with sources and actual image symbols distinguished from traditional meanings and modern reflection. No fabricated history, deterministic catastrophe claims or scientific prediction. AI only after local reading is complete; server-only keys, separately approved paid access, cannot choose or replace cards. No medical/legal/financial substitution or fear-based upselling. Audio off by default; reserve interfaces, no final audio assets supplied. Prefer local persistence; no unsolicited database, account, membership or payment system.

## Quality gates
Complete the v3 MVP without internal approval stops; run real tests/browser QA, supply screenshots/recording and a concise final product report. Never claim unrun tests, placeholder art, static screenshots as interaction, targets as measurements, or unfinished features as complete. Required viewports 1920×1080, 1440×900, 1280×720, 768×1024, 390×844. Support keyboard, focus, screen readers, skip, reduced motion, touch, safe area, image errors and no-WebGL. Pause hidden animation, release resources, lazy-load faces. Owner has final visual authority.

## M0 commands
python3 -m venv .venv; .venv/bin/python -m pip install -r requirements.txt
npm run audit:assets — integrity; npm run audit:release — intentionally fails until licensing verified.
npm test — integrity/gate regression tests. npm run assets:build — lossless rebuild from protected originals.
npm run preview:audit — loopback-only audit viewer on 4317, no product UI. Owner requests leaving the product homepage running for v3 handoff when supported.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
