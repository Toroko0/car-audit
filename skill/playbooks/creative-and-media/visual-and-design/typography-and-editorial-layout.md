---
id: creative-and-media/visual-and-design/typography-and-editorial-layout
pillar: creative-and-media
subdomain: visual-and-design
tags: [typography, editorial-layout, grids, font-licensing, readability]
file_types: ["*.css", "*.scss", "*.indd", "*.idml", "*.pdf", "*.fig", "*type*", "*layout*"]
---

# Domain Playbook: Typography, Grid & Editorial Layout

*Covers: Type hierarchy and scale discipline, measure/leading readability budgets, variable font subsetting and fallback metrics, commercial font embedding licenses, baseline grids and margins/gutters for print and multi-column digital layouts, tabular vs proportional numerals, widows/orphans/hyphens control, and multilingual/RTL script shaping.*

## Map
- **Scope Boundary**: Typographic hierarchy, layout grid, font-delivery performance, and licensing hygiene audit only—does not substitute for a brand art director's aesthetic critique or formal legal review of custom font foundry EULAs.
- **Hierarchy & Readability**: Heading/body/caption scale ratio, optimal reading measure (`45–75 ch` body), line-height (`leading`), contrast against tinted surfaces, and strict cap on active font families/weights.
- **Grid, Spacing & Pagination**: Baseline grid alignment, gutter and inner binding margin allowances (for print books/reports), bleed/trim safety, and widow/orphan/run-over rules across responsive breakpoints or page spreads.
- **Font Loading & Licensing**: Web/app/print/EPUB license separation, WOFF2 subsetting, `font-display` strategy with metric-matched fallbacks to prevent layout shift (`CLS`), and missing-glyph (`tofu`) checks.
- **Numerals & Multilingual Scripts**: `tabular-nums` alignment in data tables/pricing, kerning/tracking limits for uppercase/display text, and RTL/CJK/diacritic vertical headroom (`line-height` clipping).

## Simulate
1. **Desktop-Only Font Embedded on Web/App**:
   - Ship a custom display font bought under a 1-seat desktop license as a WOFF2 file in a high-traffic web app or PDF generator. Foundry telemetry or legal notices trigger unbudgeted retroactive per-pageview licensing fees.
2. **Un-Subsetted Variable Font Delay & CLS Jump**:
   - Load a 1.8 MB multi-script variable font family without Unicode-range subsetting or metric overrides. Body text flashes invisible (`FOIT`) on mobile networks and shifts paragraph heights on swap, ruining above-the-fold layout stability.
3. **Squeezed Inner Gutter on Bound Print Layout**:
   - Mirror symmetrical left/right margins on a 180-page perfect-bound report or book. The spine swallows 12–18 mm of inner text width, forcing readers to crack the binding open to read the first words of every verso/recto line.
4. **Proportional Numerals in Financial or Data Columns**:
   - Render invoices, pricing tables, or spec sheets using default proportional figures. Decimal points and digits jitter horizontally across rows, slowing numeric comparison and making totals look misaligned.

## Line-Level & Implementation Checks
- **Measure, Size & Leading**: Flag body paragraphs exceeding `~78` characters per line, mobile body sizes below `14–16 px` (`9–10 pt` print), or tight line-height clipping tall ascenders/descenders and diacritics.
- **License & Embedding Scope**: Confirm font assets have documented coverage matching every target channel (`desktop`, `web`, `app`, `broadcast`, `server-side PDF`).
- **Numeric & Typographic Features**: Check financial/comparison tables for `font-variant-numeric: tabular-nums`, proper curly quotes/en-dashes/em-dashes, and zero faux bold/italic synthesis.
- **Pagination & Overflow**: Verify no headings orphaned at column/page bottoms, no clipped text boxes in localized strings (`+30–40%` expansion for German/French), and adequate inner binding gutters for print.

## Verification Commands
```bash
# Audit CSS/SCSS for missing font-display, missing tabular-nums in tables, or unquoted/huge fallback chains
rg -n "(@font-face|font-family|font-display|tabular-nums|font-synthesis)" *.css *.scss 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Desktop-only font license on web/PDF** | Unlicensed `.woff2`/embedded font in production | Legal breach, takedown demand, and surprise retroactive enterprise licensing |
| **Symmetrical margins on bound print** | Inner gutter equals outer margin on thick spines | Text sinks into the binding crease, harming legibility and print polish |
| **Un-subsetted multi-weight font bundles** | Loading 8+ static weights across full glyph sets | Slow First Contentful Paint, invisible text flash, and severe layout shift (`CLS`) |
| **Proportional digits in data tables** | Default numerals used in invoices/metrics | Jagged decimal columns obscure order-of-magnitude differences at a glance |
| **Faux bold / faux italic rendering** | Browser/app synthesizes missing font weight | Distorted letterforms, uneven stroke contrast, and clipped italic overhangs |
| **No diacritic or script fallback testing** | Latin-only mockups pushed to multilingual prod | Missing glyphs render as blank boxes (`tofu`) or clip accents above cap-height |

## Edge Cases
- **Line-Height Clipping on Tall Scripts**: Tight display leading (`1.0–1.05`) designed for English uppercase headlines slices off Vietnamese stacked diacritics, Arabic vowel marks, or Thai ascenders completely.
- **Over-Tight Tracking on Small Body Text**: Applying negative display letter-spacing globally reduces word-space legibility on small screens and causes characters to merge under subpixel/low-DPI rendering.
- **PDF Font Subsetting vs Editable Forms**: Stripping unused glyphs when exporting interactive PDF templates causes user-typed characters outside the original subset to vanish or fall back to mismatched Courier glyphs.
- **Dark-Mode Optical Weight Bloom**: Identical font weights look noticeably heavier and tighter as light text on dark backgrounds due to halation; slightly opening tracking or stepping down one weight improves long-form comfort.

## Personas
- **Editorial / Brand Designer**: Needs disciplined typographic scale, clean baseline grids, proper numeral settings, and realistic multilingual expansion headroom before layout lock.
- **Frontend / Design-Systems Engineer**: Needs subsetted WOFF2 assets, metric-matched fallback stacks, explicit `font-synthesis: none`, and zero layout shift during webfont load.
- **Print Production Specialist**: Needs asymmetric binding gutters, bleed/trim safety, embedded vector-safe fonts, and zero RGB black body text overprint surprises.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When custom fonts licensed solely for desktop design work are converted to WOFF2 and shipped in web apps or server-side PDFs, unlicensed channel embedding triggers retroactive foundry fees; verify explicit web/app/PDF embedding rights before integrating font binaries.
- When thick perfect-bound print layouts use symmetrical left and right page margins, the binding spine consumes the inner edge and obscures copy near the fold; add extra inner gutter allowance proportional to page count and paper stock before final pagination.
- When data tables, invoices, or pricing grids render with default proportional numerals, varying digit widths misalign decimal points across rows; enforce `font-variant-numeric: tabular-nums` on every numeric column and KPI counter.
- When stylesheets reference weights or italic styles missing from the shipped font bundle without setting `font-synthesis: none`, browsers invent distorted faux-bold or faux-oblique letterforms that hurt readability; ship real weight/italic files or clamp CSS rules strictly to installed axes.
- When editorial containers lock typography into fixed pixel heights with `overflow: hidden` or disable zoom scaling, readers enlarging text to 200% for accessibility lose clipped headlines and final lines; use fluid `rem`/intrinsic spacing and `min-height` containers so scaled type reflows intact.
- When multi-script interfaces mix Latin body text with Arabic, Hebrew, or CJK runs without testing paired fallback metrics and line-height headroom, ascenders/diacritics clip vertically and baseline alignment jumps awkwardly mid-sentence; pair explicit Unicode-range fallback stacks and test mixed-script lines with generous leading (`>= 1.5`) before lock.
