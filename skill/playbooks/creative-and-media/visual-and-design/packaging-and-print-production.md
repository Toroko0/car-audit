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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always knock out ink and varnish on glue-flap zones; glossy UV coatings prevent packaging adhesives from bonding, causing boxes to pop open in transit.
- **Print Packaging Exported in RGB Without Bleed Margins**: When print-ready artwork is exported in sRGB without 3mm bleed margins or outlined fonts, presses shift colors and trim cuts leave white edges; convert to CMYK, include bleed, and outline or embed fonts.
- **Print Artwork Exported in RGB Without Bleed**: Sending packaging or print files in RGB without bleed margins or outlined fonts causes dull color shifts and white trim slivers after die-cutting. Convert to CMYK with the printer's ICC profile, include 3mm bleed, and outline all fonts.
- **Print Typography Using Thin Hairline Weights on Coated Stock**: Reversing light hairline fonts out of rich multi-ink black backgrounds causes ink spread and dot gain to choke fine strokes during commercial offset printing. Use heavier text weights, single-ink black for small body copy, and verify crispness on physical press proofs before full production runs.
- **Print Packaging Artwork Submitted Without Bleed or CMYK Proof**: Sending RGB files without bleed margins or embedded fonts to commercial printers produces shifted neon colors, substituted typefaces, and thin white trim slivers along die-cut edges. Convert to the printer's ICC CMYK profile, extend backgrounds three millimeters past trim, and outline or embed fonts before export.
- **Print Packaging Bleed Area Trim Misalignment**: Exporting print packaging artwork files without 3mm outer bleed margins causes white border artifacts after die cutting. Extend background artwork colors 3mm beyond trim lines.
- Placing retail barcodes over glossy curves, seam folds, or dark low-contrast backgrounds breaks handheld laser scanning at checkout counters. Reserve a flat quiet zone around every barcode printed in high-contrast dark ink on a light matte background verified with a test scan.
- Keep an unobstructed white quiet zone around printed retail barcodes and test physical scans with a standard handheld reader before bulk pressing. Decorative stripes near barcode edges cause failed register scans.
- Printing retail barcodes over glossy metallic foil or dark gradients ruins optical contrast and stalls grocery or retail POS scanning. Keep barcodes dark on solid matte light quiet zones.
- Folding heavy printed cardstock across dark ink coverage without creasing or scoring splits the coated layer and leaves ragged white cracks. Specify score lines and varnish choices in the dieline spec.
- Setting ingredient lists, safety warnings, or dosage lines in thin hairline scripts below minimum press point sizes clogs ink traps and fails regulatory readability inspections. Reserve expressive display fonts for hero titles and use clean medium-weight sans-serifs at readable print sizes for critical copy.
- Exporting full-bleed flyers or box artwork strictly to the final trim edge produces thin white sliver borders whenever guillotine blades drift slightly during cutting; extend background imagery past the trim line by standard bleed margins.
- Exporting print-bound brand art in RGB without soft-proofing the press CMYK profile causes severe color shifts on saturated hues. Convert and proof under the printer ICC profile before final sign-off.
- Exporting packaging artwork without outer bleed or placing text right at the trim line causes white slivers or clipped letters from guillotine drift. Extend background art past trim bleed and keep all critical copy inside the inner safe margin.
- Setting fine body copy in 4-color rich black causes slight press plate shifts to produce colored fuzzy edges around letters. Set small body text to 100 percent K-only black and reserve rich black for wide solids.
- Exporting edge-to-edge print layouts sized strictly to final trim dimensions without standard bleed margins produces unprinted white slivers whenever cutting blades shift slightly. Extend background fills beyond the trim box and keep essential text inside an inner safe zone.
- Exporting full-bleed packaging or flyers sized strictly to the finished trim box leaves slivers of unprinted white paper whenever the die-cutter drifts slightly. Extend background imagery and solid colors 3 mm past every trim edge and keep critical text inside the safe inner margin.
- Exporting print-ready packaging artwork in RGB instead of the printer ICC CMYK profile shifts saturated blues and greens muddy on press; convert working proofs to the target CMYK profile and approve a physical press proof before mass runs.
- Convert packaging artwork to the printer's specified CMYK profile, embed all fonts or convert text to outlines, and include at least 3 mm of bleed before approving press proofs. Sending unprofiled RGB files produces dull color shifts and trimmed edges.
- Submitting neon-bright RGB design files directly to commercial offset printers forces automatic color conversion that dulls vibrant blues and greens unexpectedly on paper stock. Proof layouts inside target CMYK ICC profiles and request physical press proofs before full runs.
- Sending neon electric blues or greens exported in sRGB straight to offset presses results in noticeably muddier desaturated prints once converted to CMYK ink gamuts. Author print deliverables directly in CMYK profiles and request press proofs or Pantone spot-color checks before full runs.
- Print one actual-size paper mockup and fold or inspect viewing distance before ordering bulk packaging, posters, or signage. Digital zoom conceals tiny illegible legal text, cramped barcodes, and awkward crease intersections.

- Set document bleed (`0.125 in` or `3 mm` standard), drag edge-touching fills and images all the way to the bleed line, and check `Use Document Bleed Settings` with crop marks during print PDF export; stopping artwork at the trim edge leaves white hairline borders after cutting.
- Calculating perfect-bound book spine width from nominal paper weight instead of the printer measured sheet caliper shifts cover artwork onto the front or back board past 200 pages; always lock spine dimensions using the printer confirmed PPI or caliper formula before final export.
- Exporting press-ready layouts with unverified default transparency settings leaves white knock-out text accidentally flagged as overprint, causing it to disappear completely on the printed sheet. Run an automated preflight check for white-on-overprint objects before releasing files to print.
- Signing off on a vendor press proof while a parallel copy edit updates the source package creates a race where outdated artwork goes to mass printing with no rollback once plates are imaged. Freeze source files with a checksummed version tag before releasing proofs for sign-off.
- Scaling finished packaging layouts at the printer to fit an alternate carton compresses barcode bar widths past scanner tolerances. Regenerate vector barcodes at final print dimensions and test-scan hard proofs.
- Applying full-bleed gloss lamination or spot varnish across a retail carton silently creates glare that breaks optical barcode scanning at checkout. Knock out coatings over the barcode and quiet zone and test scan a physical press proof under overhead lighting.
- Exceeding the press total ink coverage ceiling causes wet sheets to offset, smear, and stick together during high-speed stacking on uncoated or coated stock. Check CMYK ink totals in preflight and convert artwork with the printer ICC profile enforcing a 240 to 300 percent cap.
- When dieline structural files place creases or perforations running perpendicular to corrugated flute or paperboard grain direction, folds crack coatings and cartons lose stacking strength; verify grain orientation matches the manufacturer's structural spec before press lock.
