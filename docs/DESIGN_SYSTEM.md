# Design system — M0 candidates, not approved M1 design

Candidate tokens: void #07070C; obsidian #0D0D16; abyss #151322; antique gold #B89A5C; bright gold #E5CD91; aged bronze #80663C; parchment #D8CBB3; muted text #918B85; blood red #682B35; mystic purple #33243F; celestial blue #24394F. Calibrate against the real pale damask background and ivory card back in M1. No final color/contrast signoff yet.

Metal components need directional highlights, patina, engraved edges and subtle brushed imperfections; avoid flat yellow. Typography candidates: UnifrakturMaguntia/UnifrakturCook/Pirata One for brand/ritual/chapters; Cormorant Garamond/EB Garamond/Cinzel for readable text, compatible Chinese serif. No fonts downloaded; licenses unverified, selections pending. Use serif body at least 16px, visible keyboard focus, reduced motion and sufficient contrast.

Sacred geometry, alchemy, astrology, constellations, crescents/suns, Gothic arches and floral manuscript ornaments support hierarchy without obscuring text/cards. No emoji primary icons, neon, cartoon or dashboard visual language. CTA engraved metal with subtle border sheen. Card containers preserve varying aspect ratios using contain; no cropping to force a common ratio. Mobile composition is redesigned vertically, not scaled desktop.

M1 must deliver a separate design preview with real background, back, border, typography, metal and atmosphere; desktop/mobile screenshots and animation review before M2.

## M1.1 visual lab implementation
Atmosphere-only scope: three candidate background directions, original ivory card-back relationship and a small system-serif content specimen. No custom Gothic font files or final typography system were introduced; M1.2 remains unauthorized. Developer controls are separate local tools, not product UI components or M1.5 deliverables. Settings live in src/config/atmosphere.defaults.ts and visual-presets.ts, with portable JSON defaults in docs/config. Owner chooses final visual parameters in the live lab.
