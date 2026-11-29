# Animation specification — planned, not implemented in M0

Persistent atmosphere: original background → slow dark matter/nebula → distant stars → golden dust → occult rings → content. Continuous across routes; low-frequency twinkle, subtle parallax/vignette/fog, no text obstruction or obvious loops. CSS/Canvas fallback; lower mobile density, device-pixel-ratio cap, pause hidden tabs and release listeners/frames.

Card engine: stack/fan/horizontal selection with perspective, paper thickness and natural shadow. Hover candidate scale 1.05–1.12, tilt ±8°, lift 12–24px, 250–450ms; tune visually. Shuffle separates, interleaves and regroups; random results never depend on timing.

Reveal 2.5–4s: selected → ascension to center/scale → dim/focus → energy/ring → true Y flip with correct backface visibility → in-plane orientation 0°/180° → restrained impact → settling and text. No mirrored text, clipping, flash, jumps or stuck controls. Skip resolves to exactly the same immutable final result; cancel/unmount cleans pending frames/timers. Reduced-motion uses a short clear transition, no parallax or particles.

Shared renderer configured by ElementalTheme {id,primaryColor,secondaryColor,particleType,particleDensity,glowIntensity,motionSpeed,ringStyle,revealEffect}. Major: cosmic purple/gold orbit; swords: silver-blue air/blades; wands: dark-red fire/amber embers; cups: moonlit blue fluid/ripples; pentacles: bronze/green minerals/heavy geometric motion. No five copied engines. Important individual card VFX deferred.

Audio engine interface only until assets supplied: opt-in, master/ambient/SFX/mute; default silent. M3 needs a genuinely operable demo or recording, screenshots alone do not prove interaction.

## M1.1 actual engine
One render coordinator capped near60 draw frames/s; raw WebGL continuous procedural fields, seeded independent star/dust motions, slow SVG geometry and smoothed pointer parallax. Phase time freezes on manual pause/reduced motion/hidden. Smaller scene widths reduce particle budgets; reduced motion disables moving particles and pointer parallax. WebGL lost/unavailable falls back to Canvas; no Canvas retains CSS/original/SVG. Geometry/card preview is not a draw or flip sequence. M3 reveals remain unimplemented.
