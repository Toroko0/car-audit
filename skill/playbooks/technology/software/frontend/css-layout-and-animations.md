---
id: technology/software/frontend/css-layout-and-animations
pillar: technology
subdomain: frontend
tags: ["css", "layout", "animations", "responsive", "typography"]
file_types: ["*.css", "*.scss", "*.tsx"]
---
# Domain Playbook: CSS Layout, Responsive & Animations

*Covers: Sticky positioning, stacking contexts, flexbox/grid, viewport units, typography, and GPU animations.*

## Map
- Inspect layout containers, `overflow`/`transform` ancestors, `z-index` stacks, and keyframe rules.

## Simulate
- Test mobile browser chrome resizing (`100dvh`), RTL layouts, and `prefers-reduced-motion`.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Broken `position: sticky` | `overflow: hidden` ancestor | Sticky header never sticks |
| Layout-thrashing animation | Animating `width`/`height`/`top` | Janky frames on mobile |

## Edge Cases
- Check `flex-shrink: 0`, `min-width: 0` on flex children, and font fallback metrics for CLS.

## Personas
- **Mobile Browser User**: Sees clipped viewports and jumping headers while scrolling.

## Line-Level & Implementation Checks
- Verify composited properties (`transform`, `opacity`) and avoid global `will-change`.

## Verification Commands
```bash
npm run build
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Configure a generous `rootMargin` (e.g., `200px`) on IntersectionObservers used for lazy-loading to ensure assets are fetched before they scroll into view.
- Coordinate `@font-face` declarations at the host shell level rather than burying them inside microfrontends to prevent redundant 5MB font downloads.
- Use the standard `gap` property for flexbox layouts, but be mindful of wrapping behavior; ensure containers allow wrapping (`flex-wrap: wrap`) to prevent horizontal overflow.
- Implement the roving tabindex pattern correctly for custom widgets (like toolbars or grids) by updating `tabindex="0"` on the active element and `-1` on others.
- Prioritize width-based breakpoints (`min-width`) over `orientation: landscape` media queries to support responsive layouts on tablets and foldable devices accurately.
- Prefix CSS custom properties (e.g., `--mfe-auth-primary`) in Microfrontends to prevent them from silently overwriting the host application's design tokens.
- Use `auto-fit` to expand items to fill available space, and `auto-fill` when you need to maintain empty grid tracks for alignment purposes.
- Mark `touchstart` and `wheel` listeners `{ passive: true }` when they do not call `preventDefault()` so the browser need not wait for JavaScript before scrolling.
- Use `dvh` (dynamic viewport height) or `svh` instead of `vh` to prevent layouts from being hidden beneath mobile browser address bars that expand/collapse.
- Provide graceful `@supports` fallbacks for `grid-template-columns: subgrid`, as it is not fully supported in older enterprise browsers.
- Wrap `:hover` CSS pseudo-classes inside `@media (hover: hover) and (pointer: fine)` to prevent sticky hover states on touch-first mobile devices.
- Add explicit `role="table"`, `role="row"`, and `role="cell"` attributes if applying `display: block` or `display: flex` to native HTML `<table>` elements.
