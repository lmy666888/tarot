> Active branch: `design/static-silver` uses the supplied static damask and silver-gray theme; see [STATIC_SILVER.md](STATIC_SILVER.md). The astral gold implementation described below remains intact on `main`. Reading functionality is unchanged.

# Gilded Astral Gothic — implemented system

Midnight ink, antique gold, ivory parchment, celestial geometry and illuminated manuscript structure. CSS tokens and actual component rules live in `src/app/product.css`; the full layered atmosphere is exact `config/owner-atmosphere-v1.json`. Original gray damask, ivory floral card back and reading decoration are retained as supplied.

Self-hosted UnifrakturMaguntia is used for Latin display headings and provisional The Arcana branding. Cormorant Garamond serves readable Latin body text; Noto Serif SC provides compatible Simplified Chinese. Unicode-ranged font CSS loads subsets on demand. All font binaries are unmodified official distributions; source, SHA256 and OFL documents live in `docs/fonts/` and `public/fonts/licenses/`.

GothicHeading, GothicButton, GoldBorder, ReadingPanel, IlluminatedInitial, OrnateDivider, Modal and ConfirmModal share spacing, focus, gold rules and manuscript textures. Reading panels use the Owner decorative asset. No rounded SaaS tiles, neon purple or emoji primary symbols. Body is21px Latin /17px Chinese, responsive reductions; blackletter is not used for dense prose.

Card material adds exterior metallic edges, paper depth and directional glint without recoloring or cropping source art. Every image is contained at its original ratio. Independent display-plane reversal preserves full artwork. Hover lift/tilt respects±6 degrees. The shuffle gathers/interleaves/fans real supplied backs. Ascension/focus/rotation/impact/settling reveal phases total3.3s; skip and reduced-motion bypass ornamental movement. Major arcana has orbital light; swords silver wind; wands rising embers; cups vessel/ripples; pentacles grounded crystals.

Desktop split hero, compact navigation and centered manuscript; tablet reflows;390px uses touch-friendly controls, paginated deck and a layered mobile menu above content. Dialogs/revelations use body portals. Visible keyboard focus, modal focus trap, Escape, >=44px primary controls, live state messages and reduced motion are implemented. Exact1920/1440/1280/768/390 CSS viewport evidence is in evidence/mvp. Physical-device validation remains separate from emulation.
