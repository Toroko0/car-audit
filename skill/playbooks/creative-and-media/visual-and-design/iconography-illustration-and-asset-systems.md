---
id: creative-and-media/visual-and-design/iconography-illustration-and-asset-systems
pillar: creative-and-media
subdomain: visual-and-design
tags:
  - iconography
  - svg
  - illustration-systems
  - visual-assets
  - design-systems
file_types:
  - "*.md"
  - "*.txt"
  - "*.svg"
  - "*icon*"
  - "*illustr*"
  - "*sprite*"
  - "*asset-system*"
---
# Domain Playbook: Iconography, Illustration & Asset Systems

*Covers: UI icon families and vector grids, stroke-weight/corner-radius optical consistency, pixel-grid snapping at 16/24/32px, dark-mode/high-contrast SVG theming (`currentColor`), RTL directional mirroring, SVG sanitization/optimization (removing scripts, embedded fonts, `clipPath` bloat), accessibility labeling (`aria-hidden` vs `title`), and contributor style-drift governance.*

## Map
1. **Grid, Optical Weight & Style Contract**: Define canonical artboard sizes (e.g., `16`, `20`, `24 px`), live-area padding, stroke width, cap/join rules, corner radii, and filled-vs-outlined state conventions so icons from different contributors balance optically.
2. **Color, Contrast & Theming**: Verify UI icons use semantic `currentColor` or theme tokens rather than hardcoded hex fills, and test spot illustrations across light, dark, sepia, and high-contrast modes with `>= 3:1` non-text contrast for functional UI icons.
3. **Directionality, Semantics & Accessibility**: Classify every icon as directional (mirror in RTL: back/forward arrows, progress chevrons) vs non-directional (checkmarks, clocks, logos, brand marks), and separate decorative icons (`aria-hidden="true"`) from standalone interactive icon buttons (requiring accessible labels).
4. **Build Pipeline, Security & Licensing**: Sanitize user- or vendor-supplied SVGs against inline `<script>`, external `<image href>` tracking URLs, and duplicate `id="a"` collisions inside inline sprites; verify third-party icon/illustration licenses allow bundling, modification, and commercial redistribution.

## Simulate
- Render the entire icon set side by side at `16px` and `24px` on a `1x` non-Retina display: do curves or strokes blur onto half-pixels, or do dense icons collapse into muddy blobs?
- Toggle the interface into dark mode and RTL (`dir="rtl"`) simultaneously: do hardcoded `#111111` paths vanish, do clocks wrongly mirror backward, or do forward/back arrows point the wrong way?
- Inline two SVG illustrations into the same HTML DOM page: do colliding generic gradient/mask IDs (`id="clip0"`, `id="grad1"`) cause one illustration to inherit the wrong mask and disappear?

## Line-Level & Implementation Checks
- **ViewBox & Live-Area Discipline**: Confirm every icon uses a square integer `viewBox` (e.g., `0 0 24 24`) with centered optical padding and no unclipped transforms or oversized strokes extending past the canvas edge.
- **No Duplicate SVG Internal IDs**: Check inline SVG pipelines prefix or strip generic `id="a"` / `clip0` / `linearGradient` definitions so multiple SVGs on one page never corrupt each other's masks or fills.
- **Sanitization & Sprite Safety**: Strip embedded `<script>`, event handlers (`onload`, `onclick`), raster base64 dumps, and external font/image links from production SVG assets.
- **Accessible Labeling**: Verify decorative icons inside labeled buttons set `aria-hidden="true"`, while icon-only actions provide an explicit `aria-label` or visually hidden text rather than relying on SVG tooltips alone.

## Verification Commands
```bash
# Scan SVG assets and docs for hardcoded black fills, inline scripts, generic colliding IDs, or missing viewBox
rg -ni "(<script|onload=|data:image/|id=\"(clip0|a|grad1|Layer_1)\"|fill=\"#000|stroke=\"#000|no rtl)" *.svg *icon* *illustr* *sprite* *.md 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Half-pixel stroke blurring** | Exporting `1.5px` or unaligned strokes straight from large vector artboards to `16px` | Sub-pixel anti-aliasing turns crisp UI icons fuzzy and uneven on standard displays |
| **Hardcoded hex fills inside SVGs** | Leaving `#000000` or `#FFFFFF` fills inside inline UI icons | Icons vanish invisibly when users toggle dark mode or high-contrast themes |
| **Colliding inline SVG `<defs>` IDs** | Embedding exported assets directly with default `id="clip0"` or `id="a"` | First SVG defines the mask/gradient; later SVGs break visually or vanish entirely |
| **Blanket RTL icon mirroring** | Applying `transform: scaleX(-1)` to every icon in RTL locales | Clocks, checkmarks, coffee mugs, and brand logos flip backwards inaccurately |
| **Unsanitized third-party SVGs** | Dropping untrusted/vendor `.svg` uploads straight into inline HTML or `<img>` | Inline `<script>` or `onload` handlers execute arbitrary XSS inside the app origin |
| **Icon-only buttons without labels** | Rendering bare `<svg>` inside `<button>` with no `aria-label` or hidden text | Screen-reader users hear "button, button" with zero indication of the action |

## Edge Cases
- **Optical Weight Mismatch Between Geometric Shapes**: A `20px` square occupies ~27% more visual mass than a `20px` circle or triangle at identical stroke width; constrain bounding shapes inside optical keyline grids (e.g., `18px` square vs `20px` circle vs `22px` wide rectangle) so icons feel balanced in rows.
- **Hidden Raster Bitmaps Wrapped in `.svg`**: Designers sometimes embed multi-megabyte PNGs inside an `.svg` wrapper (`<image href="data:image/png;base64,...">`), ruining crisp scaling, bloating bundles, and fooling automated vector checks.
- **Stroke Scaling Distortion on Non-Uniform Resize**: Resizing outlined icons without `vector-effect="non-scaling-stroke"` or outlined/expanded paths makes thin strokes vanish at `16px` and turn chunky at `48px`.
- **Contributor Attribution & Style Drift**: Mixing rounded-cap `2px` icons with sharp-miter `1px` icons from separate stock packs produces an amateurish Frankenstein UI even when every individual icon looks sharp alone.

## Personas
- **Design Systems / Icon Designer**: Needs strict keyline grids, consistent stroke/corner rules, dark/light token parity, and balanced optical mass across 16/20/24px sizes.
- **Frontend Engineer**: Needs sanitized, deduplicated-ID inline SVGs, explicit `viewBox` attributes, `currentColor` inheritance, and proper `aria-hidden`/`aria-label` contracts.
- **Accessibility / Localization Lead**: Needs `>= 3:1` non-text contrast, screen-reader-safe labeling, and explicit RTL mirror vs do-not-mirror metadata per icon.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When multiple exported SVGs are inlined onto the same page while keeping editor-generated `<defs>` IDs like `id="clip0"` or `id="grad1"`, browser DOM ID lookups collide and later illustrations inherit missing or wrong masks; namespace or strip internal SVG IDs automatically during asset bundling.
- When UI icons keep hardcoded `#000000`/`#FFFFFF` fills or omit `currentColor` inheritance, switching to dark mode, hover states, or forced high-contrast modes renders critical controls invisible against matching surfaces; enforce semantic `currentColor` tokens on UI icons and check `>= 3:1` non-text contrast in both themes.
- When third-party or user-uploaded `.svg` files are embedded inline without sanitization, hidden `<script>`, `onload` attributes, or external `<image href>` links execute XSS or leak viewer IPs; run every SVG through a strict allowlist sanitizer (or serve untrusted vectors via sandboxed image origins) before shipping.
- When RTL layouts apply blanket horizontal flipping (`scaleX(-1)`) across all icons instead of flagging directional assets individually, non-directional glyphs like checkmarks, clocks, and brand logos render backwards while text-bearing icons become unreadable; maintain an explicit `mirrorInRtl` manifest flag per icon rather than flipping globally.
