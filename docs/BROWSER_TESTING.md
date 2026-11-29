# Browser verification standard

Owner authorization: docs/VERIFICATION_RECOVERY_AUTHORIZATION.txt. Independent project-local Playwright Chromium is the primary reproducible acceptance path. IAB can show the lab but is not the sole source of exact viewport evidence.

Install: npm ci; PLAYWRIGHT_BROWSERS_PATH=.local/browsers npx playwright install chromium. Browser binaries remain local, ignored and isolated from sibling projects. Run npm run test:e2e; Playwright starts the local server when none is present and uses one worker, fresh contexts, explicit CSS viewports and DPR 1. Five required sizes: 1920×1080,1440×900,1280×720,768×1024,390×844. Touch/DPR emulation is additional evidence, not a replacement or physical phone claim.

Infrastructure preflight precedes the real asset page in each context. Save requested size, innerWidth/Height, documentElement.clientWidth/Height, DPR, visualViewport dimensions/scale, actual PNG IHDR dimensions, Chromium and Playwright versions. Scrollbars may change clientWidth; compare CSS viewport against innerWidth and screenshot scale:'css', fullPage:false. Never change application CSS to compensate for a broken tool or resize screenshots to claim target acceptance.

Audit checks all 81 decodes and natural ratios, contained drawn geometry and captions, no overflow or failed image responses, then captures top/middle/bottom plus complete high/medium/low representative figures. Raw evidence is docs/evidence/recovery. Figure screenshots are clearly distinct from viewport screenshots.

Lab tests cover presets, all required viewport layouts, real control values, draft switching, local persistence, export, copy, validated import and rejection, reset, keyboard clean exit, reduced motion, DPR caps, mobile budget, manual pause, WebGL unavailable, context loss/restore, no Canvas and repeated navigation teardown. JSON data is read from actual rendered diagnostics/config state. No test-only state is used to fabricate renderer performance.

Diagnostics FPS/frame time are browser rAF cadence, not GPU timings. Measure quiet headed and headless sessions separately and verify selected preset before labeling samples. Mobile CSS/DPR simulation is not a physical phone. Background tests must assert actual document.hidden; merely creating a second Playwright page is not proof because automated focus emulation can keep targets visible. If native hidden state is unavailable, report that limit and separately label controlled visibility-event tests. Repeated-navigation pending-rAF checks do not prove absence of all heap leaks.

Recording: Playwright recordVideo from the actual running page, explicit viewport/video size, finalize context before saving. Never synthesize animation from still images. Screenshot contact sheets may resize copies for comparison, but retain all original PNGs and their metric JSON.
