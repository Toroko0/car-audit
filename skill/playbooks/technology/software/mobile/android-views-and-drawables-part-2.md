---
id: technology/software/mobile/android-views-and-drawables-part-2
pillar: technology
subdomain: mobile
tags: ["android", "views", "recyclerview", "canvas", "drawables"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Views And Drawables (Part 2)

*Covers: Additional edge cases overflowed from `android-views-and-drawables.md`.*

## Map
- Identify modules, entry points, and configuration relevant to android views and drawables (part 2).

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
./gradlew lintDebug testDebugUnitTest
```

## Learned Edge Cases
- Converting intricate full-screen artwork into complex VectorDrawables inflates CPU rasterization time and stalls first-frame inflation on budget Android devices. Use WebP bitmaps for complex art and keep vectors simple.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
