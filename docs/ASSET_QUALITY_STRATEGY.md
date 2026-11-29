# Asset quality strategy — M0.1

Three tiers based on native width (project thresholds, not an industry certification): high ≥1000px, medium 400–999px, low <400px. Deck: 12 high, 8 medium, 58 low; all 81 assets: 14 high, 9 medium, 58 low. Classifications do not imply sharp scans, restored detail or production acceptance.

All dimensions and per-file SHA-256 are machine-readable in data/asset-quality.json and asset-manifest.json. No AI, replacement, upscale, crop or original mutation.

| Derivative | Width cap | All 81 files total | Use |
|---|---:|---:|---|
| Thumbnail | min(160, native width) | 1,400,666 bytes | Small catalogue previews |
| Standard | min(600, native width) | 6,753,062 bytes | Audit and standard card preview |
| Detail | min(1200, native width) | 12,120,498 bytes | Detail view, always retains native ceiling |

Q88 detail totals 12.12MB vs 49.83MB lossless fidelity baseline, 75.68% smaller. Decoration is capped at1200px and large source art may be downsampled; compare at matched resolution before interpreting codec differences. Current derivatives are local-development candidates, not final visually approved production assets. Source originals (22.07MB) and fidelity baselines are retained.

Comparison: cached-memory Pillow decoding, seven loads/file, median-of-file-medians 1.860ms lossless vs 1.749ms Q88. CPU only, includes Pillow decode work; not browser/GPU/INP/FPS, no assertion of universal speed improvement. PSNR recorded per asset is an RGB numerical comparison at detail resolution; cannot certify lettering or artistic quality. Source bytes are cached, not a network benchmark.

Inspected title/detail samples: Fool, Tower, Ace of Swords. Q88 keeps printed titles readable at the reviewed display sizes with slight texture/edge softening; low native detail remains low detail. No new symbols, lettering or pixels claimed as restored. The enlarged title contact sheet is an inspection aid, not a new high-resolution delivery asset. Other Q88 faces have automatic size/decode checks, not a claim of exhaustive artistic approval. The audit viewer includes a same-asset lossless/Q88 comparison and a browser decode button; browser decode timing was NOT successfully executed due control-surface limitations.

| Asset | Quality tier | Native pixels |
|---|---|---|
| major-00 | native-medium | 736×1224 |
| major-01 | native-high | 1108×1920 |
| major-02 | native-medium | 735×1250 |
| major-03 | native-medium | 695×1202 |
| major-04 | native-high | 1110×1869 |
| major-05 | native-high | 1200×2053 |
| major-06 | native-high | 1080×1777 |
| major-07 | native-high | 1080×1812 |
| major-08 | native-high | 1199×2098 |
| major-09 | native-high | 1200×2133 |
| major-10 | native-high | 1200×2077 |
| major-11 | native-medium | 960×1654 |
| major-12 | native-low | 368×640 |
| major-13 | native-low | 284×499 |
| major-14 | native-medium | 640×1081 |
| major-15 | native-medium | 546×916 |
| major-16 | native-low | 236×399 |
| major-17 | native-medium | 622×1074 |
| major-18 | native-high | 1086×1810 |
| major-19 | native-high | 1080×1750 |
| major-20 | native-low | 235×402 |
| major-21 | native-medium | 736×1223 |
| swords-01 | native-low | 300×526 |
| swords-02 | native-low | 300×521 |
| swords-03 | native-low | 300×533 |
| swords-04 | native-low | 300×534 |
| swords-05 | native-low | 300×527 |
| swords-06 | native-low | 300×518 |
| swords-07 | native-low | 300×521 |
| swords-08 | native-low | 300×518 |
| swords-09 | native-low | 300×522 |
| swords-10 | native-low | 300×518 |
| swords-11 | native-low | 300×525 |
| swords-12 | native-low | 300×524 |
| swords-13 | native-low | 300×535 |
| swords-14 | native-low | 300×526 |
| wands-01 | native-low | 300×523 |
| wands-02 | native-low | 300×521 |
| wands-03 | native-low | 300×530 |
| wands-04 | native-low | 300×527 |
| wands-05 | native-low | 300×526 |
| wands-06 | native-low | 300×520 |
| wands-07 | native-low | 300×529 |
| wands-08 | native-low | 300×530 |
| wands-09 | native-low | 300×522 |
| wands-10 | native-low | 300×517 |
| wands-11 | native-low | 300×527 |
| wands-12 | native-low | 300×527 |
| wands-13 | native-low | 300×523 |
| wands-14 | native-low | 300×534 |
| cups-01 | native-low | 300×537 |
| cups-02 | native-low | 300×531 |
| cups-03 | native-low | 300×530 |
| cups-04 | native-low | 300×526 |
| cups-05 | native-low | 300×537 |
| cups-06 | native-low | 300×532 |
| cups-07 | native-low | 300×524 |
| cups-08 | native-low | 300×526 |
| cups-09 | native-low | 300×529 |
| cups-10 | native-low | 300×527 |
| cups-11 | native-low | 300×535 |
| cups-12 | native-low | 300×517 |
| cups-13 | native-low | 300×519 |
| cups-14 | native-low | 300×530 |
| pentacles-01 | native-high | 1086×1810 |
| pentacles-02 | native-high | 1080×1798 |
| pentacles-03 | native-low | 300×523 |
| pentacles-04 | native-low | 300×530 |
| pentacles-05 | native-low | 300×524 |
| pentacles-06 | native-low | 300×521 |
| pentacles-07 | native-low | 300×528 |
| pentacles-08 | native-low | 300×524 |
| pentacles-09 | native-low | 300×523 |
| pentacles-10 | native-low | 300×516 |
| pentacles-11 | native-low | 300×526 |
| pentacles-12 | native-low | 300×527 |
| pentacles-13 | native-low | 300×527 |
| pentacles-14 | native-low | 300×522 |
| background | native-medium | 736×919 |
| card-back | native-high | 1116×1915 |
| reading-decoration | native-high | 1645×3146 |
