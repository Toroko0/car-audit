---
id: creative-and-media/visual-and-design/brand-identity-and-style-guides
pillar: creative-and-media
subdomain: visual-and-design
tags: [branding, typography, color-contrast, style-guide, identity]
file_types: ["*.svg", "*.fig", "*.css", "*.tokens.json"]
---
# Domain Playbook: Brand Identity and Style Guides

*Covers: Visual identity systems, logo usage rules, color palettes, type scales, and multi-channel brand kits.*

## Map
- **Positioning & Differentiation Anchor**: Visual territory relative to top 3 competitors (avoid category-clone palettes).
- **Logo System & Clear Space**: Primary lockup, compact icon/favicon mark, monochrome variants, and minimum pixel/mm sizes.
- **Color Palette & Accessibility Tokens**: Primary, neutral, semantic (success/warn/error) pairs with dark/light modes.
- **Typographic Hierarchy**: Display/body/mono pairings, web-safe fallbacks, line-height ratios, and licensing scope.
- **Application & Governance Rules**: Explicit "Do / Don't" visual misuse examples and asset export specs (SVG/PNG/PDF).

## Simulate
1. **WCAG Contrast Matrix Audit**: Test every foreground/background token pair. Require >= 4.5:1 contrast for body text (< 18pt) and >= 3.0:1 for large headings (>= 18pt bold or 24pt) and UI icons across both light and dark themes.
2. **16px Favicon & Monochrome Stamp Test**: Scale the secondary mark down to 16x16px (browser tab) and 1-color black-on-white (receipt/emboss). Flag intricate gradients or thin hairlines (< 1.5px stroke at target size) that blur into blobs.
3. **Font Licensing & Fallback Stress Check**: Verify font licenses explicitly cover web views, mobile app embedding, and commercial print; simulate a CSS load failure to confirm fallback metrics avoid severe layout shift.
4. **3-Second Category Blind Test**: Place the identity mockup alongside 3 direct competitors with names blurred. If a cold viewer cannot distinguish the brand's tone/mark, sharpen silhouette or palette contrast.
5. **Template Stress-Test (Worst-Case Copy)**: Pour a 42-character German/long headline and a 3-word CTA into the social/web templates to verify type scale and grid margins hold without clipping.

## Line-Level & Implementation Checks
- **WCAG Foreground/Background Pair Math**: Verify every semantic text/background token pair (`--fg-primary` on `--bg-surface`, button text on `--accent`) meets `>= 4.5:1` (body) and `>= 3.0:1` (large text/icons).
- **SVG ViewBox & Stroke Minimums**: Check exported SVG logos for explicit `viewBox` attributes, outlined text paths (no missing system fonts), and stroke widths `>= 1.5px` at 24px icon scale.
- **Dark-Mode & Inverted Asset Parity**: Confirm every light-mode logo and surface token has a corresponding dark-mode token/SVG (never relying on `filter: invert()`).
- **CSS Token & Fallback Stack Completeness**: Verify typography tokens declare system fallbacks (`'Inter', system-ui, -apple-system, sans-serif`) and include neutral/error/warning ramps.
- **CMYK / Pantone Print Equivalents**: Confirm every digital hex brand color lists calibrated CMYK/Pantone values for print and merch vendors.

## Verification Commands
```bash
# Validate design token JSON syntax and check for duplicate hex values
jq empty tokens/*.tokens.json

# Inspect SVG logos for missing viewBox or embedded <text> elements that break without fonts
rg -L 'viewBox=' assets/logos/*.svg 2>/dev/null || true
rg -n '<text' assets/logos/*.svg 2>/dev/null || true

# Check CSS custom properties for missing fallback fonts
rg -n 'font-family:' styles/*.css 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Low-Contrast Pastel Brand | Trendy light-gray or neon text on white cards | Fails accessibility audits; unreadable on cheap monitors |
| Unscalable Detail Logo | Multi-layer illustration used as primary mark | Becomes illegible smudge at 24px avatar or embroidery |
| Missing Neutral & Semantic Ramps | Guide specifies 2 brand colors, zero grays/errors | Designers invent ad-hoc hex codes; UI fragments fast |
| Unlicensed Desktop-Only Font | Designer picks free-for-personal font for commercial app | Legal takedown risk or expensive emergency re-typeset |
| Abstract Moodboard Without Rules | 40 pages of vibes, zero spacing/grid/export specs | Contractors produce inconsistent deliverables |
| Dark-Mode Neglect | Logo and palette work only on pure white canvas | White-box artifacts appear in dark OS/email clients |

## Edge Cases
- **Co-Branding & Partner Lockups**: Define exact divider geometry, relative optical height matching, and clearance rules when appearing beside client or sponsor logos.
- **Print vs. Digital Color Drift**: Provide explicit Pantone/CMYK conversions alongside sRGB hex codes; neon digital blues (`#00F0FF`) shift drastically duller on uncoated paper stock.
- **Sub-Brand Architecture**: Clarify upfront whether new products inherit a monolithic master brand or get distinct accent palettes under a shared parent grid.

## Personas
- **Frontend Engineer**: Needs exact CSS tokens, SVG viewBoxes, and clear state colors without guessing.
- **Accessibility Auditor**: Fails any text/button pair under 4.5:1 / 3.0:1 or color-only status cues.
- **Print & Merch Vendor**: Needs vector CMYK/Pantone files, minimum embroidery thickness, and 1-color marks.
- **External Freelance Designer**: Tests whether the guide enables consistent assets in < 30 minutes without asking Slack questions.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Always ship an explicit inverted (white-on-dark) SVG logo asset alongside the dark-on-light SVG; relying on CSS `filter: invert()` corrupts multi-tone brand marks.
- Publishing brand hex swatches without pre-approved foreground-background contrast pairs forces designers to improvise low-contrast buttons and badges. Document verified accessible pairs inside the style guide.
- Delivering only a wide primary logo forces developers to crush fine lettering into tiny 16-pixel favicons and app icons. Provide a simplified square monoline glyph for micro sizes.
- Showing only ideal logo applications leaves external vendors guessing about drop shadows, stretching, low-contrast overlays, and unapproved color recoloring. Include a concise visual do-not-do grid illustrating the most frequent mark distortions explicitly.
- Defining primary brand colors exclusively against pure white backgrounds causes unreadable low-contrast links and badges once products ship dark-mode themes. Specify paired accessible light and dark surface tokens verified against WCAG contrast minimums.
- Naming a custom typeface without matching metric-compatible fallback fonts causes jarring layout shifts while webfonts stream in on slow links. Document explicit fallback stacks and line-height parity.
- Sharing master logo SVGs with live unexpanded strokes makes line thickness look bloated at small sizes and spindly on large banners. Outline strokes and convert live text to paths in distribution assets.
- **Brand Style Guide CMYK Color Gamut Out-Of-Bounds Clip**: Defining digital brand primary colors in RGB without verifying CMYK print equivalencies results in dull desaturated physical print marketing materials. Define matching PANTONE or calibrated CMYK color tokens.
- **Brand Style Guide Secondary Palette WCAG Contrast Failure**: Specifying brand palette color pairings without verifying WCAG AA contrast ratios (4.5:1 for normal text) leads to non-compliant marketing sites and application UIs. Mandate minimum contrast ratio verification numbers in brand color specification tables.
- When visual identities standardize on fonts without checking web, mobile, and broadcast licensing tiers, engineering hits legal blocks right before launch; verify distribution licenses before locking brand typography.
- When decks shift title baselines and margin widths across consecutive slides, visual jumps distract audiences during talks; lock shared master slide templates with consistent snap guides.
