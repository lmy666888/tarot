# Tarot — M1.1 Atmosphere Atelier

Local independent repository: `/Users/mingyi/Projects/tarot`, sibling of `/Users/mingyi/Projects/snowmate`.

Current delivery: read `docs/M0_1_RECOVERY_REPORT.md` and `docs/M1_1_REPORT.md`. Historical M0 evidence remains in `docs/M0_REPORT.md`. The complete original requirements are preserved in `docs/MASTER_PROMPT.txt`. This stage contains no tarot product interface, random engine or AI integration.

Setup: `python3 -m venv .venv` then `.venv/bin/python -m pip install -r requirements.txt`.
Run `npm test`, `npm run audit:assets`, `npm run assets:build`. `npm run audit:release` currently fails because all 81 licenses are unverified. `npm run preview:audit` serves a diagnostic asset viewer only on 127.0.0.1:4317.

The files in assets/originals are byte-identical copies; the Downloads source directory is untouched. Production lossless WebP derivatives are fidelity baselines, not final size-optimized delivery. No remote, deployment, external fonts, sound or paid AI.

## M0.1 status

Owner conditionally approved M0. M0.1 adds responsive contained-image audit frames, quality tiers, no-upscale Q88 variants, isolated license registry and four new tests. Run `npm run assets:variants` and `npm run audit:build` to regenerate. `npm test` now includes the original eight plus four M0.1 tests. Existing exact lossless baseline validation is unchanged.

M0.1 remains BLOCKED because the browser control surface did not produce the five requested actual viewport dimensions. See docs/M0_1_REPORT.md. M1.1 `/design-lab` has NOT been implemented; it becomes executable without another approval only after the M0.1 gate passes. Do not implement M1.2–M8.

## Current delivery: M0.1 PASS + M1.1 implemented

Read docs/M0_1_RECOVERY_REPORT.md and docs/M1_1_REPORT.md. Exact viewport infrastructure now uses independent project-local Chromium; original blocked reports are retained as history. M1.1 stops for Owner style review, with no M1.2–M8 work.

Local app: `npm ci`, then `PLAYWRIGHT_BROWSERS_PATH=.local/browsers npx playwright install chromium` if browsers are absent; `npm run dev` serves `http://127.0.0.1:4317/design-lab` and `/audit.html`. Python `.venv` setup remains required for asset tests. `npm test`, `npm run test:config`, `npm run test:e2e`, `npm run typecheck`, `npm run lint`, `npm run build` are separate reproducible checks. `npm run measure:lab` captures actual desktop/mobile-emulated headed/headless samples and a browser video; it needs the local app running and a graphical macOS session for headed results.

Switch presets; adjust layer parameters; Save locally restores current config after reload. Export JSON for durable handoff; importable defaults are in docs/config. Clean preview hides tool panels; Escape exits. Native background-tab measurement is limited by test environment, separately documented from controlled visibility-event verification. No physical-phone/GPU timer/long-heap measurements are claimed. No public deployment or remote repository.
