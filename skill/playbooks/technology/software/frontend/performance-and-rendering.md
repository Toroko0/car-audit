---
id: technology/software/frontend/performance-and-rendering
pillar: technology
subdomain: software
tags: [web-vitals, ssr, bundle-size, rendering, memory-leaks]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.html", "*.css", "*.vue", "*.svelte"]
---
# Domain Playbook: Performance & Rendering

*Covers: Core Web Vitals (LCP, INP, CLS), bundle budgets, code splitting, SSR/hydration, image/font delivery, virtualization, and memory leaks.*

## Map
- **Critical rendering path**: HTML/SSR stream -> CSSOM -> JS parse/hydrate -> LCP asset fetch -> interactive event loop.
- **Core Web Vitals targets**: `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1` at p75 on mid-tier mobile over 4G.
- **Asset & bundle budget**: Initial route JS (`<= 170 KB` gzipped), critical CSS, preloaded LCP image/font, and route-level lazy chunks.
- **Runtime render loop**: Virtualized lists (`> 100` rows), memoized expensive selectors, debounced high-frequency inputs, and Web Workers for heavy compute.
- **Resource teardown**: Observers (`ResizeObserver`, `IntersectionObserver`), timers, and DOM caches cleaned up on unmount.

## Simulate
- **Core Web Vitals threshold check (4G + 4x CPU throttle)**: Simulate mid-tier mobile in DevTools/Lighthouse; verify `LCP <= 2.5s`, `INP <= 200ms` (click filters/modals during hydration), and `CLS <= 0.1` (zero layout jump as images/ads/banners load).
- **Bundle & waterfall inspection**: Check initial JS payload (`<= 170 KB` gz) and verify heavy dependencies (charts, rich-text editors, PDF viewers, `moment`/locales) are dynamically imported only on routes that use them.
- **10,000-row list & typing latency trace**: Render `10,000` items or type rapidly into a table filter; verify DOM node count stays `< 1,500` via windowing/virtualization and main-thread long tasks stay `< 50ms`.
- **CLS element check**: Inspect every `<img>`, `<video>`, web font, and async banner; verify explicit `width`/`height` or `aspect-ratio`, `font-display: swap` with size-adjusted fallback, and reserved skeleton heights.
- **Memory-leak heap snapshot diff**: Open/close a complex drawer or chart 15 times and force GC; confirm retained heap size stabilizes rather than growing monotonically (`+5 MB/cycle`).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Unbounded barrel imports (`import { X } from 'lib'`) | Tree-shaking disabled or CJS bundle pulled | Initial JS bundle bloats by 500 KB–2 MB, delaying TTI/INP |
| Lazy-loading the LCP hero image (`loading="lazy"`) | Browser defers above-the-fold hero image | LCP degrades by 1–3s waiting for JS/layout pass |
| Images/embeds missing dimensions | Async assets finish loading after text paints | Sudden layout shift (`CLS > 0.25`) makes users misclick buttons |
| Rendering 2,000+ DOM nodes without virtualization | Large table or infinite feed grows | Scroll jank (`< 15 fps`), high memory, and `> 500ms` INP |
| Synchronous layout thrashing in scroll/resize | Reading `offsetHeight` then mutating style in loop | Forced reflow every frame causes severe animation stutter |
| Blocking third-party scripts in `<head>` | Tag manager / analytics / chat widget loads sync | Delays First Contentful Paint and main-thread responsiveness |
| Missing `rel="noopener"` / uncleaned Observers | Long SPA session across 30 route transitions | Tab RAM climbs to GBs until mobile browser kills tab |

## Edge Cases
- **Hydration flash / double-fetch on SSR**: Server embeds serialized query cache, but client key mismatch causes immediate redundant refetch and UI flicker on load.
- **Invisible text (FOIT) on custom web fonts**: Missing `font-display: swap` hides all headings for `3s` on slow 3G connections.
- **Image format & DPR mismatch**: Serving a `4000px` PNG (`4 MB`) into a `200px` thumbnail slot; require `srcset`/`sizes`, AVIF/WebP, and CDN resizing.
- **Canvas / WebGL context exhaustion**: Mounting >8 chart canvases on one dashboard hits browser WebGL context limit (`~16`), blanking earlier charts.
- **Service Worker stale-shell trap**: Aggressive SW cache serves old `index.html` referencing deleted hashed JS chunks (`404 ChunkLoadError` on deploy).

## Personas
- **Moto G4 on Slow 4G**: Runs on 4x slower CPU and 1.6 Mbps network where a 1 MB JS bundle freezes clicks for 4 seconds.
- **All-Day Tab Power User**: Keeps the SPA open for 8 hours across 100 route transitions, exposing even tiny observer/listener leaks.
- **Click-During-Hydration Visitor**: Taps the primary CTA at `t = 1.1s` right as SSR HTML appears before JS listeners attach.
- **10k-Row Data Analyst**: Opens an unpaginated table with 10,000 records and types in the live search box.

## Line-Level & Implementation Checks
- **Observer, timer & listener cleanup**: Verify every `useEffect` / component mount creating `ResizeObserver`, `IntersectionObserver`, `setInterval`, or `addEventListener` returns a cleanup function calling `.disconnect()` / `clearInterval()` / `removeEventListener()`.
- **Image dimensions & LCP priority**: Check `<img>` tags set explicit `width`/`height` (or `aspect-ratio`) to prevent CLS, and above-the-fold LCP hero images do *not* set `loading="lazy"` (use `fetchPriority="high"`).
- **Dynamic imports & barrel-file avoidance**: Flag top-level imports of heavy libraries (`chart.js`, `pdfjs`, `monaco`, `lodash`) or unshaken barrel files; require `React.lazy` / `next/dynamic` or subpath imports.
- **List virtualization & no layout thrash**: Confirm lists > 100 items use windowing (`@tanstack/react-virtual`) and scroll/resize handlers never interleave DOM reads (`offsetHeight`) with writes.

## Verification Commands
- `npm run build` — checks production bundle sizes and route-chunk splitting budgets.
- `npx eslint .` — catches missing effect cleanups and unoptimized `<img>` usage.
- `npx lhci autorun` (or `npx playwright test tests/perf/`) — measures LCP, INP, CLS, and memory-leak stability.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **CLS on Dynamic Font Loading Without Fallback Size**: Loading custom web fonts without declaring properly sized fallback fonts causes text to visually jump when the font swaps, destroying Cumulative Layout Shift scores.
- **CLS Unsized Media Layout Shift**: Always specify explicit `width` and `height` attributes or CSS aspect-ratio rules on images, videos, and dynamic embeds to reserve space and prevent Cumulative Layout Shift (CLS) during page loading.
- **Lazy Route Without Suspense and ErrorBoundary Crashes**: Lazy-loading route components with `React.lazy()` without a `<Suspense>` boundary or error boundary crashes the app when a chunk fails to load on flaky networks; wrap lazy routes in `<Suspense>` and a retryable ErrorBoundary.
- **CSS Will-Change Layer Memory Bloat**: Overusing the CSS `will-change` property forces the browser to create excessive compositor layers, leading to massive memory bloat and potential crashes on low-end devices. Use `will-change` sparingly and remove it after the animation completes.
- **DOM Node Leak on Detached Event Listeners**: Failing to remove event listeners on the window or document objects when a component unmounts prevents the garbage collector from freeing the detached DOM nodes, leading to severe memory leaks over time.
- **Dynamic Import Waterfall Delay**: Chaining sequential dynamic imports creates a deep network waterfall that delays Time to Interactive. Preload critical chunks or use Promise.all for parallel dynamic imports.
- **Animate Transform Instead of Layout Properties**: Animate compositor-friendly `transform` and `opacity` where possible instead of `top`, `left`, `width`, or `height`, which can trigger layout work on every frame.
- **Apply Saved Theme Before First Paint**: Apply the saved color theme before first paint rather than waiting for client hydration; otherwise a dark-mode visit can flash the default light theme.
- **Unhandled Audio Suspend**: Actively call `AudioContext.suspend()` when the browser tab loses visibility to conserve battery life and CPU on mobile devices.
- **Suspended Audio Context**: Resume the AudioContext within a direct user interaction callback (click/touch), as browsers auto-suspend audio initialized on page load.
- **Audio GC Interruptions**: Pre-allocate audio buffers and avoid creating new objects in tight audio processing loops to prevent Garbage Collection audio stuttering.
- **Audio GC Stuttering**: Avoid creating short-lived objects inside tight `onaudioprocess` loops (ScriptProcessorNode) to prevent Garbage Collection pauses from causing audio stuttering.
- Call disconnect() on Web Audio API nodes (e.g., GainNode, OscillatorNode) when they are no longer in use to prevent memory leaks.
- Pass `{ alpha: false }` to `getContext()` if the canvas does not require transparency, allowing the browser to optimize compositing.
- Batch Canvas API draw calls (e.g., using a single beginPath() for multiple lines) to drastically reduce CPU overhead.
- Listen for the `webglcontextlost` event and gracefully halt rendering, then listen for `webglcontextrestored` to rebuild shaders and textures.
- Use createImageBitmap() to decode images asynchronously off the main thread before drawing them to a canvas.
- Multiply the canvas internal `width`/`height` by `window.devicePixelRatio` and scale down via CSS to prevent blurry rendering on high-DPI screens.
- Cap HTML5 Canvas dimensions to safe limits (e.g., 4096x4096px) and handle `null` context returns, as mobile browsers will silently fail on massive canvases.
- Utilize OffscreenCanvas in a Web Worker for complex, continuous rendering to keep the main thread free for UI interactions.
- Use `Math.floor()` or bitwise OR (`| 0`) to round coordinates to integers when drawing images to the canvas to prevent expensive sub-pixel anti-aliasing calculations.
- Avoid heavily nested `context.save()` and `context.restore()` calls in critical render loops; manually reverse transformations (e.g., `translate(-x)`) for better performance.
- Group canvas drawing operations by color or style to minimize expensive `fillStyle` or `strokeStyle` context changes.
- Do not abuse `translateZ(0)` or `will-change` on hundreds of elements simultaneously, as creating too many hardware composite layers exhausts GPU memory.
- Never animate layout-altering properties like flex-basis, width, or margin; use transform: scale() to avoid forced synchronous layouts.
- Avoid animating CSS variables (custom properties) that are tied to layout dimensions, as this triggers expensive paint and layout recalculations on every frame.
- Prefer box-shadow over filter: drop-shadow() for simple rectangular elements, as filters are heavily CPU-bound and cause animation jank.
- Avoid animating CSS grid track sizes (`grid-template-columns`) directly, as this forces heavy layout recalculations; animate `transform` instead.
- Use event listeners on `window.matchMedia` rather than evaluating it synchronously in tight loops or render cycles to detect viewport changes efficiently.
- Avoid mutating the dimensions of an element inside its own ResizeObserver callback to prevent "ResizeObserver loop limit exceeded" errors and layout loops.
- Batch DOM reads (like `offsetHeight`) and writes (like `style.height`) using `requestAnimationFrame` inside scroll event listeners to avoid layout thrashing.
- Avoid using the universal selector (*) inside deeply nested CSS rules to prevent severe layout recalculation performance hits.
- Use the will-change CSS property sparingly and remove it after the animation completes; overusing it consumes massive GPU memory.
- Loading external web fonts without font-display swap causes Flash of Invisible Text and high Cumulative Layout Shift scores. Include font-display swap in font face rules and pre-render fallback font metrics.
- Never render localized dates, times, or timezone-dependent formatting directly on the server, as the client browser timezone will inevitably cause a hydration mismatch.
- Ensure strict HTML semantics on the server (e.g., never nest a `<div>` inside a `<p>`), because the browser automatically corrects it, breaking React's hydration map.
- Avoid conditionally rendering different DOM structures on the first pass based on `typeof window !== "undefined"`; wait for the first `useEffect` to safely render client-only logic.
- Use `getAll()` for bulk data retrieval in IndexedDB rather than iterating over a cursor manually, to minimize main thread blocking overhead.
- Use the `<picture>` element with `<source>` tags to serve next-gen formats (WebP, AVIF) while always providing a standard JPEG/PNG fallback.
- Never apply `loading="lazy"` to LCP (Largest Contentful Paint) hero images above the fold, as it delays the browser's critical fetch scanner.
- Always provide explicit `width` and `height` attributes (or CSS aspect ratios) on lazy-loaded images to prevent severe layout shifts when they finally render.
- Never apply `loading="lazy"` or JavaScript-based lazy loading to hero images above the fold, as it delays discovery and ruins the LCP Web Vital.
- Prefer native `loading="lazy"` over heavy JavaScript IntersectionObserver libraries for basic image lazy loading to reduce main thread execution time.
- Always utilize the `srcset` attribute on images to serve appropriately scaled assets based on the device's screen width and pixel density (DPR).
- Creating IntersectionObserver instances for infinite scroll lists without calling disconnect on component unmount leaks DOM nodes. Always invoke disconnect inside cleanup functions.
- Wrap `React.lazy()` route chunks in a `Suspense` fallback and an error boundary with a recovery path; a failed dynamic import otherwise leaves the route in an uncaught render error on flaky networks or stale deployments.
- Avoid using CSS `background-image` for LCP elements; use an `<img>` tag with `fetchpriority="high"` so the browser preload scanner can discover it immediately.
- Ensure the Largest Contentful Paint (LCP) element (like a hero image or text) is present in the initial HTML payload (SSR) rather than requiring JavaScript to render.
- Preload critical web fonts and use `font-display: swap` to ensure text-based LCP elements paint immediately using fallback fonts.
- Reuse a single global AudioContext instance instead of creating a new one per sound, as browsers enforce a strict limit of 6 concurrent contexts.

