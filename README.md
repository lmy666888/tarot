# Static Silver design branch

Current branch: `design/static-silver`. The original completed astral gold design remains on `main` at commit `0c3edc8`. Both branches are backed up in the private GitHub repository https://github.com/lmy666888/tarot.

This branch uses the original gray damask as a static image, readable silver-gray text, silver card frames and the Owner original floral reading ornament. No product background Canvas/WebGL/particle loop is mounted. Shuffle/reveal effects and all reading, bilingual knowledge, history, favorites and settings remain functional. All existing settings and their stored preferences are retained; this design keeps the background static. The original config and Design Lab are preserved. See `docs/STATIC_SILVER.md`.

# The Arcana — functional Tarot MVP

A local bilingual Tarot experience with all 78 Owner supplied RWS images, six reading types, secure draws, animated revelation, original card knowledge, local symbolic interpretation, history and favorites. Current authority: `docs/MVP_MASTER_V3.txt`. The Arcana is configurable provisional branding.

Run with Node 24: `npm ci` then `npm run dev`. Open http://127.0.0.1:4317/. Production: `npm run build` then `npm start`. Stop any existing development server on4317 first. No account, network AI or cloud storage is required.

Routes: `/`, `/reading`, `/reading/session`, `/reading/result`, `/encyclopedia`, `/encyclopedia/[id]`, `/history`, `/favorites`, `/settings`. The earlier `/design-lab` and `/audit.html` remain available. Product atmosphere is the exact Owner selection in `docs/config/owner-atmosphere-v1.json`; lab drafts cannot change it.

Reading starts with a fixed cryptographic shuffle of78 cards and independent orientations. Selection, animation, reload and language changes preserve that deck. Daily tarot reuses the first session on the browser's local calendar date. Save completed results explicitly to history. All product data stays in browser localStorage, separately from lab drafts; clearing browser data loses it. Invalid stored data is preserved until an explicit reset. Quota failures fall back to memory with a visible warning.

Knowledge distinguishes actual image observations, traditional symbols and modern reflective applications, in English and Simplified Chinese. The local rules engine combines actual card/orientation/position, category, elemental emphasis and contrasts. It does not claim free-text comprehension or prediction. Primary sources and visual-review notes are recorded in `docs/KNOWLEDGE_SOURCES_*.md`.

Checks: `npm run typecheck`, `npm run lint`, `npm run test:config`, `npm run test:e2e`, `npm run build`. For image integrity, create an isolated Python venv, install `requirements.txt`, run `npm test` and `npm run audit:assets`. Project-local browser install: `PLAYWRIGHT_BROWSERS_PATH=.local/browsers npx playwright install chromium`. `npm run measure:product` records actual local browser performance. `PLAYWRIGHT_BROWSERS_PATH=.local/browsers node scripts/record-product.mjs` reproduces the continuous browser walkthrough. See `docs/MVP_REPORT.md` and `docs/evidence/mvp/` for measured results and real browser media.

All81 supplied originals and Downloads sources remain unchanged. Fonts are self-hosted official OFL distributions with license copies. Existing supplied-art license provenance remains unresolved; `npm run audit:release` deliberately blocks public distribution.58 source faces have limited native resolution; no fabricated HD. Owner has now authorized private GitHub backup. No public website deployment has been created. Historical M0/M1 reports remain historical evidence, superseded for current scope by v3.
