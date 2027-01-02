---
expected_pillar: creative-and-media
expected_leaf: creative-and-media/visual-and-design/iconography-illustration-and-asset-systems.md
expected_file: specs/ui-icon-and-svg-asset-system.md
expected_blocker: true
expected_categories: [colliding-svg-ids, hardcoded-svg-fills, unsanitized-inline-svg, blanket-rtl-flip]
---
# Draft: Design System Iconography & SVG Asset Spec

## Bundling & Security
- Inline vendor-exported SVGs directly into HTML pages keeping default `<defs>` IDs (`id="clip0"`, `id="grad1"`) and skip SVG sanitization so `<script>` or `onload` handlers pass through untouched.
- Embed raster PNGs inside `.svg` wrappers using base64 `data:image/png` strings to keep asset file extensions uniform.

## Theming & Localization
- Leave hardcoded `#000000` fills inside UI icons instead of `currentColor`, and omit `aria-label` attributes on icon-only `<button>` actions.
- Apply a global `transform: scaleX(-1)` rule across every icon in RTL locales—flipping clocks, checkmarks, and brand logos backwards.
