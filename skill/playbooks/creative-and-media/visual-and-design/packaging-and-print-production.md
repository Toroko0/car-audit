---
id: creative-and-media/visual-and-design/packaging-and-print-production
pillar: creative-and-media
subdomain: visual-and-design
tags: [print, packaging, cmyk, preflight, production]
file_types: ["*.ai", "*.indd", "*.svg"]
---
# Domain Playbook: Packaging and Print Production

*Covers: Retail packaging dielines, books/zines, posters, merch print specs, and vendor preflight checklists.*

## Map
- **Mechanical Dieline & Folds**: Trim size, bleed margin, safety zone, crease/fold lines, and glue-flap clearance.
- **Color & Ink Profile**: CMYK / Pantone spot separations, ICC profile (`FOGRA39` / `GRACoL`), and Total Ink Coverage (TIC).
- **Resolution & Typography Specs**: Raster DPI at final print scale, embedded/outlined fonts, and rich-black vs. 100K body text.
- **Regulatory & Barcode Zone**: UPC/EAN quiet zones, nutrition/ingredients font minimums, recycling/compliance marks.
- **Proofing & Physical Mockup**: Digital soft-proof, wet/contract proof, and 1:1 physical folded dummy test.

## Simulate
1. **Bleed, Trim & Safety Tolerance Check**: Verify bleed extends `>= 3mm` (0.125 in) past trim on all edges, critical text/logos stay `>= 4-5mm` inside trim/creases, and dieline strokes sit on an unprinted overprint spot layer.
2. **Resolution & Ink Limit Preflight**: Audit all placed raster imagery at 100% print scale for `>= 300 DPI` (line art `>= 600-1200 DPI`), Total Ink Coverage `<= 280-300%` (coated) or `<= 240%` (uncoated/newsprint), and small black body text (`<= 10pt`) set to `100% K` only (never 4-color rich black) to prevent misregistration halos.
3. **1:1 Paper Dummy Fold Test**: Print the dieline at 100% scale on cardstock, cut, and fold physically. Check whether spine text centers cleanly, tuck flaps clear inserts, and upside-down back panels are caught before plate-making.
4. **Barcode Scan & Quiet-Zone Audit**: Verify barcode sits at >= 80% magnification in high-contrast dark ink on light flat background (never metallic foil or curved corner) with clean quiet zones; scan physical test print with a mobile scanner.
5. **30% SKU / Finish Cost Cut**: Simulate cutting specialty finishes (foil stamp, spot UV, soft-touch lamination) by 30% to test whether typography and structure carry shelf impact on standard CMYK stock alone.

## Line-Level & Implementation Checks
- **Bleed & Trim Box Geometry**: Verify PDF MediaBox/BleedBox extends `>= 3mm` (`0.125 in`) beyond TrimBox on all four sides and critical copy stays `>= 4-5mm` inside TrimBox/fold creases.
- **Color Space & Ink Coverage Check**: Confirm zero RGB/sRGB objects remain in print-ready PDFs, Total Ink Coverage stays `<= 280-300%` (coated) / `<= 240%` (uncoated), and `<= 10pt` black body text uses `0C 0M 0Y 100K` only.
- **Embedded/Outlined Font & Image DPI Audit**: Verify 100% of fonts are embedded or outlined and all placed raster images meet `>= 300 DPI` at final 1:1 print dimensions.
- **Dieline Overprint & Glue-Flap Knockout**: Confirm cut/crease/perf lines sit on a dedicated non-printing spot layer set to overprint, and glue-flap zones have ink/varnish knocked out.
- **Barcode Contrast & Quiet Zone**: Verify UPC/EAN/QR codes use dark 100K ink on flat light stock with intact quiet zones and `>= 80%` magnification.

## Verification Commands
```bash
# Inspect PDF page boxes (TrimBox, BleedBox, MediaBox) and dimensions
pdfinfo -box print-ready.pdf

# Verify all fonts are embedded in the print PDF
pdffonts print-ready.pdf

# List placed image DPI and color spaces (Gray/CMYK vs RGB) inside the PDF
pdfimages -list print-ready.pdf
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Zero-Bleed Edge Artwork | Background color stops right at trim line | Guillotine tolerance leaves ugly white paper slivers |
| Rich-Black 8pt Body Copy | Small text uses C60 M40 Y40 K100 | Slight press misregistration creates blurry colored halos |
| RGB-to-CMYK Late Surprise | Vibrant neon screen colors exported straight to CMYK | Print arrives muddy and dull compared to client mockup |
| Dieline Flattened into Artwork | Cut/crease lines left on CMYK print layer | Factory prints dashed red fold lines across 5,000 boxes |
| Unchecked Spine Math | Spine width guessed before final page count/GSM | Cover title wraps onto front/back edge off-center |
| Foil/UV Over Tiny Text | Thin 6pt serif or barcode placed on textured/foil finish | Unreadable smudge and failed retail barcode scans |

## Edge Cases
- **Uncoated / Kraft / Newsprint Substrates**: Account for heavy dot gain (15-25%) by lightening shadow details and avoiding hairline rules `< 0.5pt` or reversed-out white text `< 8pt`.
- **Multi-SKU / Multi-Language Sleeves**: Isolate variable text and barcodes on a single black-plate layer so language swaps don't force re-imaging CMYK plates.
- **Shrink-Wrap & Shipping Abrasion**: Place scannable barcodes and fragile ink areas away from heat-seal seams and high-rub outer edges unless scuff-varnished.

## Personas
- **Prepress Technician**: Rejects RGB files, missing bleeds, low-DPI images, and un-outlined/missing fonts.
- **Structural Packaging Engineer**: Checks flute direction, crush strength, glue-flap ink knockouts, and assembly tolerances.
- **Retail Shelf Buyer**: Evaluates 6-foot visibility, tamper seals, and barcode compliance.
- **Compliance / Legal Reviewer**: Audits mandatory warnings, net weight font height, and country-of-origin marks.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Set document bleed (`0.125 in` or `3 mm` standard), drag edge-touching fills and images all the way to the bleed line, and check `Use Document Bleed Settings` with crop marks during print PDF export; stopping artwork at the trim edge leaves white hairline borders after cutting.
- Setting fine body copy in 4-color rich black causes slight press plate shifts to produce colored fuzzy edges around letters. Set small body text to 100 percent K-only black and reserve rich black for wide solids.
- Print one actual-size paper mockup and fold or inspect viewing distance before ordering bulk packaging, posters, or signage. Digital zoom conceals tiny illegible legal text, cramped barcodes, and awkward crease intersections.
- Exceeding the press total ink coverage ceiling causes wet sheets to offset, smear, and stick together during high-speed stacking on uncoated or coated stock. Check CMYK ink totals in preflight and convert artwork with the printer ICC profile enforcing a 240 to 300 percent cap.
- Signing off on a vendor press proof while a parallel copy edit updates the source package creates a race where outdated artwork goes to mass printing with no rollback once plates are imaged. Freeze source files with a checksummed version tag before releasing proofs for sign-off.
- Submitting neon-bright RGB design files directly to commercial offset printers forces automatic color conversion that dulls vibrant blues and greens unexpectedly on paper stock. Proof layouts inside target CMYK ICC profiles and request physical press proofs before full runs.
- Applying full-bleed gloss lamination or spot varnish across a retail carton silently creates glare that breaks optical barcode scanning at checkout. Knock out coatings over the barcode and quiet zone and test scan a physical press proof under overhead lighting.
- Folding heavy printed cardstock across dark ink coverage without creasing or scoring splits the coated layer and leaves ragged white cracks. Specify score lines and varnish choices in the dieline spec.
- Exporting packaging artwork without outer bleed or placing text right at the trim line causes white slivers or clipped letters from guillotine drift. Extend background art past trim bleed and keep all critical copy inside the inner safe margin.
- Always knock out ink and varnish on glue-flap zones; glossy UV coatings prevent packaging adhesives from bonding, causing boxes to pop open in transit.
