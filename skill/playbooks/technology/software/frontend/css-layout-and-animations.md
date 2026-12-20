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
- Running auto-playing CSS keyframe animations without respecting user prefers-reduced-motion settings triggers vestibular motion distress. Wrap decorative animations in prefers-reduced-motion no-preference media queries.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Programmatically shift focus to the main heading (h1) of the new page on client-side route transitions in SPAs.
- Implement the roving tabindex pattern correctly for custom widgets (like toolbars or grids) by updating `tabindex="0"` on the active element and `-1` on others.
- Using physical CSS properties like margin-left instead of logical properties like margin-inline-start breaks layout alignment in Right-to-Left locales. Use CSS logical properties across design system component styles.
- Add explicit `role="table"`, `role="row"`, and `role="cell"` attributes if applying `display: block` or `display: flex` to native HTML `<table>` elements.
- Sizing interactive buttons or icon controls smaller than 24x24 CSS pixels causes frequent mis-taps. Ensure interactive target hit boxes meet minimum sizing requirements.
- Wrap hover-triggered CSS animations in `@media (hover: hover)` to prevent them from executing and sticking permanently on touch devices.
- Ensure design systems provide margin fallbacks for flexbox gap properties if supporting older browser versions that only support grid gap.
- Apply min-width: 0 to flex children to prevent unbroken text strings or large images from blowing out the flex container width.
- Apply `flex-shrink: 0` to avatars and fixed-size icons inside flex containers to prevent them from being squished when sibling text elements wrap.
- Use the standard `gap` property for flexbox layouts, but be mindful of wrapping behavior; ensure containers allow wrapping (`flex-wrap: wrap`) to prevent horizontal overflow.
- Use minmax() combined with auto-fit or auto-fill in CSS Grid to ensure columns do not collapse to zero width on small viewports.
- Use `auto-fit` to expand items to fill available space, and `auto-fill` when you need to maintain empty grid tracks for alignment purposes.
- Provide graceful `@supports` fallbacks for `grid-template-columns: subgrid`, as it is not fully supported in older enterprise browsers.
- Explicitly manage z-indexes when forcing CSS Grid items to overlap into the same grid area, as source order dictation can lead to unpredictable stacking.
- Wrap `:hover` CSS pseudo-classes inside `@media (hover: hover) and (pointer: fine)` to prevent sticky hover states on touch-first mobile devices.
- Use CSS Modules, styled-components, or strict naming conventions like BEM to scope styles and prevent cross-app contamination.
- Prioritize width-based breakpoints (`min-width`) over `orientation: landscape` media queries to support responsive layouts on tablets and foldable devices accurately.
- Use `dvh` (dynamic viewport height) or `svh` instead of `vh` to prevent layouts from being hidden beneath mobile browser address bars that expand/collapse.
- Define a standardized z-index scale in your design system tokens rather than using arbitrary high numbers like 9999.
- Use fluid typography or clamp functions to ensure text scales gracefully across small mobile screens and large desktop monitors.
- Use logical CSS properties (inset-inline-start) rather than physical properties (left, right) to ensure correct rendering in Right-to-Left languages.
- Ensure all interactive elements have a minimum touch target size of 44x44 CSS pixels for mobile usability.
- Call preventDefault on wheel events for number inputs to prevent accidental value changes while scrolling.
- Keep mobile form-control text at least 16px on iOS Safari; smaller computed font sizes trigger viewport auto-zoom and disorient users during form entry.
- Prefix CSS custom properties (e.g., `--mfe-auth-primary`) in Microfrontends to prevent them from silently overwriting the host application's design tokens.
- Coordinate `@font-face` declarations at the host shell level rather than burying them inside microfrontends to prevent redundant 5MB font downloads.
- Prevent wheel events from changing a focused quantity input, or use a text input with numeric input mode when spin-button behavior is unnecessary; page scrolling should not silently alter an order value.
- Configure a generous `rootMargin` (e.g., `200px`) on IntersectionObservers used for lazy-loading to ensure assets are fetched before they scroll into view.
- Mark `touchstart` and `wheel` listeners `{ passive: true }` when they do not call `preventDefault()` so the browser need not wait for JavaScript before scrolling.
- Rendering img elements without explicit width and height attributes or CSS aspect-ratio causes sudden layout jumps when images load. Define explicit width and height attributes or aspect-ratio styles.
- Use the `size-adjust`, `ascent-override`, and `descent-override` CSS properties on `@font-face` declarations to match fallback fonts to web fonts and eliminate CLS.
- Applying will-change transform indiscriminately across hundreds of DOM elements consumes GPU memory and degrades compositing performance. Apply will-change sparingly on active animation elements.
- Lazy loading page route components with dynamic imports without preloading JavaScript chunks on link hover creates navigation delays. Add link hover or intent preloading for code-split route chunks.
- Attaching touchstart or touchmove scroll event listeners without setting passive true forces the browser engine to wait for event completion before scrolling. Set passive true on non-canceling scroll listeners.
- Using font-display swap without size-adjust metric matching on fallback fonts causes text layout shifts when custom web fonts finish loading. Use size-adjust and metric overrides on fallback font-face definitions.
- Add font-display swap to font-face declarations to ensure text remains visible while custom web fonts download.
- Limit `<link rel="preload">` to only the most critical, above-the-fold woff2 font files to prevent network congestion that delays JavaScript loading.
- Use size-adjust, ascent-override, and descent-override in CSS @font-face to match the fallback font dimensions with the custom web font.
- Executing CPU-intensive data transformations or encryption algorithms on the main UI thread freezes user interaction and animation frames. Offload heavy computations to dedicated Web Workers.
- Use SVG icons instead of icon fonts (like FontAwesome) to prevent showing bizarre Unicode characters or empty boxes while the font file downloads.
- Rendering thousands of DOM nodes in long lists without virtualization or windowing slows scrolling FPS and causes memory leaks. Virtualize lists exceeding 100 items using virtualization libraries.
- Inline critical CSS in the document head and defer non-critical stylesheets to improve First Contentful Paint.
- Always store the integer ID returned by requestAnimationFrame and call cancelAnimationFrame during component teardown.
- Modifying element layout styles synchronously inside a ResizeObserver callback triggers ResizeObserver loop limit exceeded errors. Schedule layout mutations inside window.requestAnimationFrame().
- Modifying observed element dimensions inside ResizeObserver callback throws ResizeObserver loop limit exceeded -> Wrap size modifications in requestAnimationFrame or defer updates.
- For high-probability navigation targets, prefetch route code or data on link hover or viewport proximity rather than waiting until click, while respecting bandwidth and device constraints.
- Debounce or throttle high-frequency events (like window resize, scroll, or rapid typing) before dispatching them to the global state store.
- Applying content-visibility auto without explicit contain-intrinsic-size causes severe scroll position jumping during list virtualization -> Specify estimated element height using contain-intrinsic-size auto 500px.
- Use CSS `scroll-padding-top` to offset sticky headers when navigating to `#hash` anchors, preventing the anchor content from being hidden underneath the header.

