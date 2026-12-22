---
id: technology/software/frontend/css-layout-and-animations-part-2
pillar: technology
subdomain: frontend
tags: ["frontend", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.ts", "*.tsx", "*.js", "*.css"]
---
# Domain Playbook: Css Layout And Animations (Part 2)

*Covers: Additional edge cases overflowed from `css-layout-and-animations.md`.*

## Map
- Identify modules, entry points, and configuration relevant to css layout and animations (part 2).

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
- Animate GPU-composited transform and opacity properties rather than mutating width, height, top, or left values during transitions. Layout-triggering animations force costly full-page reflows and stutter on mid-range mobile devices.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Running aggressive parallax scrolls or looping background animations unconditionally induces discomfort for users sensitive to motion; wrap non-essential motion transitions inside prefers-reduced-motion media queries.
- Shipping aggressive scrolling or pulsing animations without honoring the prefers-reduced-motion media query causes vestibular discomfort and fails accessibility expectations. Wrap non-essential motion in a reduced-motion guard.

