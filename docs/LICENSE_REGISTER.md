# License governance — local development only

Machine registry: data/license-register.json, one row for each of 81 assets. Separate fields for originalArtworkStatus, specificScanStatus, recoloringStatus, decorationStatus and fontStatus; evidence is absent, not fabricated. All publicDistributionAllowed=false. Unknown historic artwork status is not a license determination for a scan/recoloring/decorative work. Jurisdiction and exact edition must be verified before any release.

Cards: original RWS artwork status unverified by jurisdiction/edition; specific scan unverified; recoloring edition unknown. Decorations: rights unverified, card-specific fields not applicable. No external fonts installed or bundled; future M1.2 font files require their own evidence, license text, source URL and redistribution obligations. System serif/sans may be used locally without copying font files into the project.

Owner authorized only local development and design verification while rights are unknown. No public deployment, commercial publication, third-party resource distribution, remote repository or externally hosted review bundle. Return local evidence to Owner only. The release audit continues to fail for all 81 unverified assets. Asset rebuilding must not overwrite an existing license registry; update rights only from actual evidence, never merely because generation or tests passed.
