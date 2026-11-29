# Tarot — durable engineering instructions

## Scope and authority
Read docs/MASTER_PROMPT.txt (unaltered Owner brief), docs/DECISIONS.md and docs/ROADMAP.md before work. Owner instructions override this file. Current status: M0.1 exact viewport gate PASSED using independent Playwright Chromium. Full M1.1 has been implemented and is awaiting Owner visual review; do not enter M1.2–M8. Final preset/style belongs to Owner. Read docs/M0_CONDITIONAL_APPROVAL_M1_LAB.txt and docs/VERIFICATION_RECOVERY_AUTHORIZATION.txt. Independent project-local Playwright Chromium is explicitly authorized; exact viewport gate must use CSS dimensions, DPR 1 and unscaled PNGs, never rely solely on IAB. Do not treat a passing integrity test as milestone or visual approval.

## Isolation
Only modify this independent repository /Users/mingyi/Projects/tarot. Never modify sibling snowmate, vibelearning-ai or other projects. Independent Git, dependencies, environment, server and deployment. No remote repository, public deployment or paid API calls without separate Owner authorization. No secrets in source or browser bundles. Do not use any sibling node_modules, virtualenv, browser installation or assets.

## Assets
Use all 78 verified RWS faces and the three Owner decorative assets. Do not infer suits from prefixes. pentacles-10 is V10.JPG; cups-10 is S10.JPG. Strength VIII and Justice XI. Read asset-manifest.json. Never overwrite, delete, move or alter source files in Downloads or assets/originals. Check SHA-256 before processing. Do not stretch, crop titles/numerals/symbols, recolor, generatively redraw, invent details, upscale as fake HD, download substitutes or silently ignore incomplete assets. Stop affected processing on missing assets. Upright/reversed share an image; rotate in the display plane separately from 3D Y flipping.

## Art and experience
Medieval Gothic, illuminated manuscripts, antique gold, celestial depth; no SaaS dashboards, white rounded-card templates, neon purple, cartoon cards, emoji primary symbols or excessive glass. Preserve original background, back and decoration. Existing background is gray damask and back is light ivory: calibrate layering in M1 and obtain visual approval. Brand remains provisional. Blackletter for headings only, readable serif body and compatible Chinese serif, illuminated drop caps. Verify font licenses before use.

## Architecture
Separate UI, data, random engine, animation, themes and AI provider. Prefer CSS 3D + Canvas before Three.js/WebGL. Core reading must work without WebGL. Crypto rejection sampling + Fisher–Yates; no repeated cards; independent 50/50 orientation; immutable results; rerenders and animation never draw again. Explicit state machine prevents double clicks, invalid transitions, repeated reveals and stale effects. Five configurable elemental themes share renderer. See architecture/animation specs.

## Later features and safety
All 78 cards need substantive bilingual knowledge with sources and actual image symbols distinguished from traditional meanings and modern reflection. No fabricated history, deterministic catastrophe claims or scientific prediction. AI only after local reading is complete; server-only keys, separately approved paid access, cannot choose or replace cards. No medical/legal/financial substitution or fear-based upselling. Audio off by default; reserve interfaces, no final audio assets supplied. Prefer local persistence; no unsolicited database, account, membership or payment system.

## Quality gates
Each milestone: inspect, scope, propose, implement only that stage, test, real-browser review, desktop/mobile evidence, 15-part report, STOP for Owner approval. Never claim unrun tests, placeholder art, static screenshots as interaction, targets as measurements, or unfinished features as complete. Required viewports 1920×1080, 1440×900, 1280×720, 768×1024, 390×844. Support keyboard, focus, screen readers, skip, reduced motion, touch, safe area, image errors and no-WebGL. Pause hidden animation, release resources, lazy-load faces. Owner has final visual authority.

## M0 commands
python3 -m venv .venv; .venv/bin/python -m pip install -r requirements.txt
npm run audit:assets — integrity; npm run audit:release — intentionally fails until licensing verified.
npm test — integrity/gate regression tests. npm run assets:build — lossless rebuild from protected originals.
npm run preview:audit — loopback-only audit viewer on 4317, no product UI. Owner now requests leaving the local preview running for M1.1 handoff when supported.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
