# Tarot — M0 Foundation & Asset Audit

Local independent repository: `/Users/mingyi/Projects/tarot`, sibling of `/Users/mingyi/Projects/snowmate`.

Read `docs/M0_REPORT.md` for evidence, limitations and approval decisions. The complete original requirements are preserved in `docs/MASTER_PROMPT.txt`. This stage contains no tarot product interface, random engine or AI integration.

Setup: `python3 -m venv .venv` then `.venv/bin/python -m pip install -r requirements.txt`.
Run `npm test`, `npm run audit:assets`, `npm run assets:build`. `npm run audit:release` currently fails because all 81 licenses are unverified. `npm run preview:audit` serves a diagnostic asset viewer only on 127.0.0.1:4317.

The files in assets/originals are byte-identical copies; the Downloads source directory is untouched. Production lossless WebP derivatives are fidelity baselines, not final size-optimized delivery. No remote, deployment, external fonts, sound or paid AI.

## M0.1 status

Owner conditionally approved M0. M0.1 adds responsive contained-image audit frames, quality tiers, no-upscale Q88 variants, isolated license registry and four new tests. Run `npm run assets:variants` and `npm run audit:build` to regenerate. `npm test` now includes the original eight plus four M0.1 tests. Existing exact lossless baseline validation is unchanged.

M0.1 remains BLOCKED because the browser control surface did not produce the five requested actual viewport dimensions. See docs/M0_1_REPORT.md. M1.1 `/design-lab` has NOT been implemented; it becomes executable without another approval only after the M0.1 gate passes. Do not implement M1.2–M8.
