# M0.1 Verification Recovery — PASS

2026-11-28 America/New_York. Owner accepted prior engineering commit 083fc9f and authorized independent Playwright Chromium. No asset reorganizing, regeneration or audit-page redesign was performed in this recovery.

## 1. Milestone
M0.1 exact browser verification recovered and functional gate passed. Independent Chromium resolved the verification blocker; it does not establish an internal root cause for IAB.

## 2. Scope
Installed project-local @playwright/test and its supported Chromium; built repeatable infrastructure preflight and real audit tests. Five independent contexts use explicit viewport, DPR 1, scale:'css', fullPage:false.

## 3. Implementation Summary
Minimal page preflight followed by actual /audit.html, all 81 images decoded, ratio and complete-image fit/caption bounds checked, then top/middle/bottom and high/medium/low figures captured. No CSS inverse scaling, screenshot stretching, macOS settings changes or browser-internal modifications.

## 4. Files
playwright.config.ts; tests/e2e/audit-responsive.spec.ts; helpers/viewport.ts; package manifests/lock; isolated ignored .local/browsers; BROWSER_TESTING.md; original Owner authorization preserved; recovery evidence.

## 5. Asset Integrity
Existing 12 tests passed unchanged, covering 81 original source hashes, all 243 derivatives and 78-card registry. No originals, derivatives or asset manifest overwritten. V10 pentacles mapping retained. License unknown and 58 low-resolution cards remain tracked technical debt, not local-development blockers.

## 6. Architecture
One worker and new Browser Context per viewport. PNG IHDR read directly to verify screenshot dimensions. Record innerWidth, innerHeight, document client dimensions, DPR, visualViewport dimensions/scale and versions. CSS viewport and document client width are not confused.

## 7–9. Visual / Desktop / Mobile Evidence
| Requested CSS viewport | Actual inner viewport | Screenshot PNG | DPR | Result |
|---|---|---|---|---|
|1920×1080|1920×1080|1920×1080|1|Passed|
|1440×900|1440×900|1440×900|1|Passed|
|1280×720|1280×720|1280×720|1|Passed|
|768×1024|768×1024|768×1024|1|Passed|
|390×844|390×844|390×844|1|Passed|

Each size has preflight.json/png, audit.json, top.png, middle.png, bottom.png and full-figure screenshots for major-08 (high), major-00 (medium), major-16 (low) under docs/evidence/recovery/{width}. Layout checks: all 81 decoded; no failed asset response, no horizontal overflow, object-fit contain, ratio tolerance <.006, drawn image inside frame, captions inside figures. Complete titles/numerals retained; viewport-edge clipping due scrolling is distinguished from container cropping. Reviewed representative top/middle/bottom and full-figure evidence, rather than using top screenshots as whole-page proof. Mobile is simulated Chromium CSS viewport, not physical phone.

## 10. Tests
5 exact preflight/audit E2E tests passed. Original 12 asset tests passed. The final combined E2E suite also repeats the five audit gates against the running Next local server. Logs and metric JSON retained. Typecheck/build belong to subsequent M1.1 app and are reported there.

## 11. Performance
No performance claims from the audit gate. Browser/Playwright versions are in each preflight JSON. Gate checks geometry and fidelity, not FPS/LCP/INP or GPU speed.

## 12–13. Issues / Risks
IAB width ratios remain consistent with Owner's physical/CSS conversion hypothesis, but IAB internals were not diagnosed or modified. Independent Chromium demonstrates a reliable alternative and removes the development blocker. Low native resolution and unknown exact-asset rights remain as previously disclosed.

## 14. Approval
Owner preauthorized direct M1.1 execution after this gate; no repeated approval was requested.

## 15. Next step
Entered M1.1 only after five-size audit pass. Stop after M1.1 for Owner operation and final visual direction review. M1.2–M8 remain unauthorized.
