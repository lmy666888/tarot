> Active branch: `design/static-silver` uses the supplied static damask and silver-gray theme; see [STATIC_SILVER.md](STATIC_SILVER.md). The astral gold implementation described below remains intact on `main`. Reading functionality is unchanged.

# Current architecture

Next16 App Router, React19 and TypeScript6; local Node24. Root ProductProvider owns versioned store and ProductShell owns one persistent atmosphere instance across client navigation. Route pages compose product components; Design Lab retains its own shell/controls and /audit.html remains a static integrity viewer. No server API, database or secret is used.

`src/types/tarot.ts` defines cards, spreads, sessions, interpretations and preferences. `src/data/` separates verified image metadata, six spreads and78 bilingual card records. Knowledge is dynamically imported when interpreting and loaded by knowledge routes; homepage does not fetch all78 faces. Images use local thumbnail/standard/detail variants with original dimensions; selected front is decoded before animation.

`src/engines/tarot/drawing.ts` uses WebCrypto uint32 rejection sampling and Fisher–Yates; independent orientations are frozen with the full hidden deck before any selection. Guards validate phase, capacity, index and duplication. UI never invokes randomness for animation. Interruption recovery settles an in-progress reveal using the existing card, returns interrupted interpretation to revealed, and advances interrupted shuffle to selection. Local provider validates actual positions/orientations; bilingual results are generated together and committed only if the same session is still interpreting.

`src/features/persistence/store.ts` validates version, preferences, all78 deck identities, selected indices, card/deck agreement, structured positions and both interpretations. `tarot.product.v1` is separate from lab storage. Malformed/old data is left untouched and memory-only operation is disclosed. Quota exceptions are caught. History caps500, favorites78. Explicit confirmed reset is the only normal replacement of corrupt storage. Daily records are local-date keyed and independent of history deletion.

CSS3D handles physical card edges, fan, shuffle and reveal. Reveal front/back Y rotation and orientation Z rotation are independent. Five configured elemental effects share one renderer. Dialog/reveal portals escape animated page transform contexts; focus traps, Escape, scroll-lock cleanup, skip and reduced-motion paths are implemented. Timers and renderer resources clean up on unmount.

The existing atmosphere uses raw WebGL1 low-resolution FBM/domain warp, capped resolution720×500, Canvas2D fallback, Canvas particles, layered original damask, SVG sacred geometry, gold lighting and vignette. A single rAF coordinator caps60fps and responds to visibility/pause/reduced motion. Product passes exact approved config, not saved lab drafts. Measured cadence and limits are in MVP_REPORT.md. No Three.js, motion package, remote font request or additional image package.

Tests use Node native TypeScript unit tests, Python image integrity tests, and isolated project-local Playwright Chromium for E2E, exact CSS viewports and real recording. Historical implementation plans and measurements remain in the M0/M1 reports.
