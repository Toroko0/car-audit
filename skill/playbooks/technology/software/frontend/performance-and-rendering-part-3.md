---
id: technology/software/frontend/performance-and-rendering-part-3
pillar: technology
subdomain: frontend
tags: [web-vitals, ssr, bundle-size, rendering, memory-leaks]
file_types: ["*.tsx", "*.jsx", "*.ts", "*.js", "*.html", "*.css", "*.vue", "*.svelte"]
---
# Domain Playbook: Performance And Rendering (Part 3)

*Covers: Additional edge cases overflowed from `performance-and-rendering.md`.*

## Map
- Identify modules, entry points, and configuration relevant to performance and rendering (part 3).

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
- Omitting explicit width and height attributes on HTML <img> elements forces the browser to re-layout content after images load, causing severe Cumulative Layout Shift (CLS). Fix: Always specify aspect ratio or explicit width and height attributes on image tags so the browser reserves space in the layout prior to image download.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Implement list windowing or virtual scrolling when rendering lists exceeding 100 items to prevent massive DOM node accumulation, high memory consumption, and frame drop jank during scrolling.

