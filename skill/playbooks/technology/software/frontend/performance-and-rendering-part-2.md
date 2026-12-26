---
id: technology/software/frontend/performance-and-rendering-part-2
pillar: technology
subdomain: frontend
tags: [web-vitals, ssr, bundle-size, rendering, memory-leaks]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.html", "*.css", "*.vue", "*.svelte"]
---
# Domain Playbook: Performance And Rendering (Part 2)

*Covers: Additional edge cases overflowed from `performance-and-rendering.md`.*

## Map
- Identify modules, entry points, and configuration relevant to performance and rendering (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Call `observer.disconnect()` in the React `useEffect` cleanup function to prevent memory leaks and zombie callbacks from orphaned IntersectionObservers.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Use `useRef` to store the latest state variables if you need to access them inside an IntersectionObserver callback, avoiding stale closures.
- Reserve explicit minimum height wrappers for third-party ad slots to prevent the page content from snapping downward when the ad loads.
- Always remove event listeners attached to the window or document body during component unmount phases to prevent memory leaks.
- Interleaving DOM layout reads like offsetTop with DOM writes inside loops causes forced synchronous reflow -> Batch all DOM geometry reads before performing DOM mutation writes.
- Render dynamic top-of-page banners (like cookie notices or promos) using position: fixed or overlay them, rather than pushing the DOM flow down.
- Delay the initialization of heavy third-party SDKs (like customer support chats) until after the main thread is idle or upon user interaction.
- Loading large images into DOM without decoding async blocks main thread rendering during image decode -> Add decoding async attribute to dynamic HTMLImageElement nodes.
- Rendering dynamic values like new Date() during Server-Side Rendering causes client hydration mismatch warnings and forces full DOM node re-renders. Defer browser-only dynamic values until post-hydration hooks.
- Serving single-resolution images on retina displays results in blurry rendering or transfers unnecessarily large assets to standard displays. Provide responsive srcset image variants with pixel density or width descriptors.
- Use event delegation on parent containers instead of attaching thousands of individual click listeners to list items.
- Use selective or progressive hydration frameworks to prioritize interactivity on visible components before executing heavy JavaScript bundles.
- Yield to the main thread using setTimeout or scheduler.yield() during heavy data processing to improve Interaction to Next Paint (INP).
- Batch DOM reads (e.g., getBoundingClientRect) before DOM writes to avoid synchronous layout thrashing and forced reflows.
- Adding loading=lazy to above-the-fold hero images delays Largest Contentful Paint by deferring image fetch until layout calculation. Remove loading=lazy and add preloads for LCP images.
- Use <link rel="preload"> for LCP (Largest Contentful Paint) hero images to prioritize them in the browser network queue.
- Retaining references to unmounted DOM elements in global variables or closures prevents garbage collection of entire detached DOM subtrees. Nullify references to unmounted DOM nodes in cleanup routines.
- Creating IntersectionObserver or ResizeObserver instances in components without calling observer.disconnect() on unmount leaks DOM node references. Disconnect all observers in component cleanup hooks.
- Load third-party tracking scripts asynchronously using the async or defer attributes, or inject them via a tag manager.
- Import specific utility functions instead of the entire library to enable effective tree-shaking.
- Importing single functions from large library barrel exports without sub-path exports pulls entire unused library code into initial JS bundles. Import directly from specific sub-paths or enable module tree-shaking.
- Explicitly close WebSockets and clear active intervals when a component unmounts to free up network and CPU resources.
- Optimize and minify Lottie JSON files, and defer their initialization until after the main thread is idle.
- Always add the muted attribute to <video autoplay> tags to ensure successful playback across modern mobile and desktop browsers.
- Use `startTransition` for non-urgent UI updates to keep the current UI visible while the next view prepares, preventing jarring flashes of loading skeletons.
- Avoid chaining multiple Suspense boundaries sequentially. Fetch all required data in parallel higher up the tree to prevent a stair-step loading waterfall.
- Initiate data fetching outside or high up in the component tree to prevent sequential loading waterfalls when multiple Suspense boundaries are nested.
- Avoid animating complex SVG paths with CSS transitions; use optimized JS libraries (like GSAP) or WebGL for heavy vector animations.
- Simplify complex vector illustrations and run them through SVGO before embedding them inline, as massive SVGs choke the DOM parser.
- Use SVG sprite sheets (<use href="#icon">) instead of repeating inline SVG code for icons that appear multiple times in a list.
- Prefer tree-shakeable named or subpath imports and verify package side-effect metadata; importing a broad entry point can retain unused modules in the client bundle.
- Use `font-display: optional` for heavy web fonts to tell the browser to abandon the custom font if it doesn't load instantly, completely preventing Layout Shifts.
- Ensure skeleton loading placeholders exactly match the dimensions of the final loaded content to prevent Cumulative Layout Shift.
- Handle video "waiting" and "stalled" events to provide UI feedback and attempt automated resolution recovery during poor network conditions.
- Always include the "muted" and "playsinline" attributes on HTML5 video elements if you expect them to autoplay on mobile devices.
- Use a virtualizer that measures dynamic row heights rather than a fixed size estimate when items vary; cumulative estimate error shifts scroll offsets and can jump the viewport.
- Apply `will-change` only to elements about to animate and remove it afterward; promoting hundreds of static elements creates excessive compositor layers and consumes GPU memory.
- Keep expensive filtering or parsing out of synchronous input and click handlers; yield long tasks or move work off the main thread so the browser can paint feedback promptly.
- Applying loading="lazy" to the Hero image or any above-the-fold image delays its fetch until the layout completes, severely degrading the Largest Contentful Paint score. Eagerly load critical above-the-fold images.
- Serving a single 2000px desktop image without `srcset` and `sizes` forces mobile devices on 3G or 4G to download megabytes of wasted pixels; provide responsive `srcset` widths and accurate `sizes` hints.
- Executing massive monolithic JavaScript tasks that exceed 50ms on the main thread freezes UI responsiveness, ruining Interaction to Next Paint (INP) scores. Fix: Break long synchronous tasks into smaller micro-tasks using
- Using mutable external state without tearing protection in React concurrent rendering features causes inconsistent UI states across the screen during yields. Utilize specific hooks for external stores.
- Using unstable values like array indices or random numbers as keys in mapped components triggers full unmount and remount cycles. Assign unique and stable identifiers to the key prop corresponding to the underlying data identity.
- Rendering a large unvirtualized list in React blocks the main thread, causing degraded Interaction to Next Paint (INP) and frozen UI. Implement virtualized lists using windowing libraries or apply chunked rendering techniques.
- Avoid passing unmemoized inline object literals or arrays as dependency arguments to `useEffect` or `useCallback`, because new reference allocation on every render triggers infinite execution loops.
- Loading custom web fonts without
- Modifying layout properties synchronously inside a ResizeObserver callback triggers infinite resize loops, causing the browser to throw ResizeObserver loop limit exceeded and halt rendering. Defer layout mutations or use requestAnimationFrame.
- Generating excessive arbitrary CSS utility combinations in template strings exhausts PostCSS memory limits -> Restrict dynamic class composition using design tokens.
- Executing heavy database queries inside `getStaticPaths` during Next.js builds exceeds default serverless execution timeouts -> Implement incremental static regeneration (ISR) or build-time query caching.
- When a page applies loading="lazy" to the above-the-fold hero image or Largest Contentful Paint element, the browser defers fetching until layout completes and degrades LCP; mark the primary LCP image eager with fetchpriority="high".

