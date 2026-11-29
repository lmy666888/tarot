# Static Silver alternative

Owner requested GitHub backup of the completed product, preserving its entire original design on main, and a new branch following the supplied images with static background and silver-gray typography.

Private repository: https://github.com/lmy666888/tarot. Main remains exactly0c3edc83ba3f40c354ff8997eb9370e685c83e52. Alternative branch: design/static-silver. No source image is modified; assets are existing integrity-checked derivatives of the three supplied references. The original floral ivory card back keeps its actual colors. Text is graphite silver for readability over the pale damask, with lighter silver captions inside the dark revelation overlay. Main's gold/astral rendering and complete history remain available by switching branches.

ProductShell mounts a single fixed CSS image background and no AtmosphereEngine. src/app/static-silver.css defines theme overrides, translucent manuscript surfaces, silver metal frames and visibly stronger supplied border ornament. Layout, licensed fonts,78 card data, all six spreads, fixed draw engine, interpretation, persistence and reveal effects are retained. All original settings and stored preferences remain intact. The product background is always static in this design; the pause preference is still stored and remains available in the original main design. Design Lab retains its original renderer and controls.

Run npm run build then npm start at http://127.0.0.1:4317/. Verification and actual desktop/mobile screenshots are under docs/evidence/static-silver. Original MVP evidence is preserved under docs/evidence/mvp. Public deployment is not part of this request.

Owner clarified that all existing functions must stay unchanged: no reading engine, knowledge data, interpretation provider, persistence, types or Settings component changes. Only the product visual shell and theme stylesheet change. The complete original Settings component was retained from main.

Validation:41 complete browser regression cases passed; final silver initial, unchanged background-pause setting persistence, library/favorites and source art checks passed in3 focused cases after the final styling changes.15 TypeScript unit cases,12 image integrity cases, production build, typecheck and ESLint passed. No changes under src/engines/tarot, src/data, src/features or src/types, and Settings.tsx is byte-identical to main.
