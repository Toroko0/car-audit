---
id: creative-and-media/publishing/ebooks-epub-and-digital-publishing
pillar: creative-and-media
subdomain: publishing
tags: ["epub", "ebook", "digital-publishing", "kindle", "reflowable"]
file_types: ["*.epub", "*.opf", "*.ncx", "*.xhtml", "*.md", "*ebook*", "*epub*"]
---
# Domain Playbook: Ebooks, EPUB & Digital Publishing

*Covers: Reflowable EPUB3 vs. fixed-layout formatting, semantic XHTML structure and navigation/TOC landmarks, embedded font subsetting and licensing, popup footnote/endnote compatibility across Kindle/Apple/Kobo, image DPI/dark-mode transparency handling, tables/code-block horizontal clipping, accessibility metadata, and EPUBCheck/Kindle Previewer QA.*

## Map
- Inventory target distribution platforms (Kindle KDP, Apple Books, Kobo, Google Play, direct DRM-free download), layout mode (`reflowable` vs. `fixed-layout`), ISBNs/ASINs per edition, and accessibility metadata declarations.
- Map structural spine order: cover, title page, copyright/colophon, dedication, linked `nav.xhtml` TOC (plus legacy `toc.ncx` where needed), front matter, chapters, endnotes, appendix, and back-matter call-to-action.
- Audit typography and assets: embedded font channel licenses, Unicode glyph coverage, cover resolution (`1600×2560`+ RGB), inline diagram contrast under light/sepia/dark themes, and image compression budgets (avoiding KDP delivery-fee bloat).
- Document complex elements that frequently break reflowable e-readers: wide data tables, fenced code blocks, mathematical formulas, sidebars, and multi-column layouts.

## Simulate
1. **Large-Font Reflow & Small-Screen Overflow**:
   - Bump reader font size to 200% on a 6-inch phone or e-ink viewport. Check whether wide tables, long URLs, or fixed-width code blocks force horizontal scrolling, clip right margins, or break page pagination loops.
2. **Dark-Mode & Sepia Theme Inversion**:
   - Switch an EPUB containing transparent-background PNG charts, black-stroke equations, or hardcoded `#000000` body text into dark mode. Invisible black-on-black text and stark white halo boxes ruin reading comfort.
3. **Cross-Reader Footnote & Link Navigation**:
   - Tap inline footnote markers, internal cross-references, and TOC entries in Kindle, Apple Books, and Kobo. Verify popup notes trigger cleanly with matching backlinks and zero broken `href` anchors or stale print page numbers ("see p. 142").
4. **Automated Storefront Ingestion Validation**:
   - Run `epubcheck` and Kindle Previewer conversion simulation before upload. Catch malformed XHTML entities, missing manifest items, un-declared fonts, invalid MIME types, or missing cover landmarks that trigger silent store rejections.

## Line-Level & Implementation Checks
- **Semantic XHTML & Valid EPUB3 Packaging**: Confirm valid UTF-8 XHTML, proper heading hierarchy (`h1`–`h3` matching `nav.xhtml` TOC), accurate `content.opf` manifest/spine, and zero inline hardcoded print font-sizes (`pt`/`px`) overriding user preferences.
- **Image Format, Contrast & Delivery-Fee Budget**: Check raster diagrams use crisp PNG/SVG with explicit opaque light backgrounds (or dark-mode tested alpha), photos use optimized JPEG without exceeding platform per-MB delivery surcharges, and every non-decorative image has meaningful `alt` text.
- **Clean Typography & Breaks**: Strip accidental PDF/Word artifacts (double spaces, stray soft hyphens, orphaned drop-caps, hardcoded page-break headers/footers, and print references like "turn to page 48").
- **Font Embedding Rights & Subsetting**: Verify every embedded `.otf`/`.woff2`/`.ttf` font explicitly permits *e-book embedding* (distinct from desktop/web licenses) and subset only if user-facing devices won't drop dynamic glyph variants.

## Verification Commands
```bash
# Scan source XHTML/Markdown/OPF files for print leftovers, hardcoded px/pt font sizes, or broken TODO links
rg -ni "(see page |on page \d+|TBD|TODO|font-size:\s*\d+(px|pt)|href=\"#\")" *.xhtml *.opf *.md 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Print-layout PDF converted straight to fixed-layout** | Shrunk multi-column print pages on 6-inch screens | Tiny unreadable text forces constant pinch-zoom; high storefront refunds |
| **Transparent black-line charts in dark mode** | PNG diagrams drawn with black ink and alpha background | Equations and graphs vanish completely when readers enable night mode |
| **Hardcoded body `font-size` / `color`** | Inline CSS locks text to `#000000` or `12px` | Breaks user accessibility scaling and renders black text on dark backgrounds |
| **Wide tables / code blocks clipping right edge** | Fixed pixel widths or 100-char preformatted code lines | Text gets truncated off-screen or overlaps next column silently |
| **Stale print page-number cross-references** | Body text says "See diagram on page 114" | Meaningless in reflowable ebooks; breaks reader trust and polish |
| **Missing `alt` text / invalid `epubcheck` package** | Undeclared manifest file or empty `alt=""` on figures | Fails storefront ingestion and locks out screen-reader accessibility |

## Edge Cases
- **Kindle vs. EPUB3 Footnote Popup Divergence**: Relying strictly on non-standard CSS hover tooltips breaks footnotes on e-ink devices; use standard `epub:type="noteref"` / `epub:type="footnote"` semantic pairings inside `<aside>` elements for native popups.
- **Unoptimized Full-Resolution Photos Inflating Delivery Fees**: Embedding uncompressed 6 MB DSLR photos in a $2.99 Amazon KDP ebook triggers per-MB delivery fees that erase most royalty margin; resize images to target display pixel dimensions and compress prudently.
- **CSS Drop-Caps & Floats Collapsing on E-Ink**: Complex multi-line drop-caps or floated pull-quotes frequently overlap adjacent paragraphs on older Kindle KF8/MOBI renderers; provide graceful `@supports`/media-query fallbacks.
- **Desktop-Only Fonts Embedded Inside EPUB Zips**: Packaging an EPUB with fonts bought only for desktop design work breaches foundry EULAs even if obfuscated; secure explicit ebook embedding rights or fall back to high-quality open-licensed fonts.

## Personas
- **Author / Publisher**: Needs zero storefront rejections, clean royalty margin without image-bloat penalties, and polished reading experience across Kindle, Apple, and Kobo.
- **Reader / Accessibility User**: Needs smooth font resizing, dark/sepia contrast parity, working popup footnotes, crisp diagrams, and screen-reader `alt` descriptions.
- **Production / Conversion Specialist**: Needs zero `epubcheck` errors, valid `nav.xhtml` landmarks, clean CSS reset overrides, and repeatable single-source build scripts.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When transparent-background PNG diagrams or equation images use dark ink without an opaque background plate, enabling dark mode on Kindle, Apple Books, or Kobo renders them invisible black-on-black; add a thin high-contrast light backing plate or provide SVG/theme-aware styling tested across light, sepia, and dark modes.
- When ebook stylesheets hardcode body text colors (`color: #000000`) or absolute pixel/point sizes (`font-size: 12px`), readers cannot resize text for comfort or switch safely into dark mode; inherit device foreground color for body copy and use relative `em`/`rem` sizing strictly for headings and spacing.
- When reflowable ebooks inherit print-edition cross-references ("see chart on page 84") or unlinked TOC entries, readers land at dead ends because pagination shifts dynamically by font size; replace every print page reference with a tested internal XHTML hyperlink before packaging.
- When wide multi-column tables or long code blocks are dropped raw into reflowable EPUB chapters, narrow e-ink and phone screens clip the right margin or force broken scrolling; convert dense tables into structured lists or capped-width figures and wrap code lines around 55–65 characters.
- When EPUB bundles embed uncompressed high-DPI print figures or full multi-weight desktop fonts without subsetting, file sizes bloat past storefront delivery-fee caps and slow page turns on older e-ink devices; downscale non-diagram photos to `~150–200 ppi`, compress assets cleanly, and subset embedded fonts strictly to used character ranges.
