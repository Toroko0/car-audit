---
id: technology/software/mobile/android-media-and-camera-part-2
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Media And Camera (Part 2)

*Covers: Additional edge cases overflowed from `android-media-and-camera.md`.*

## Map
- Identify modules, entry points, and configuration relevant to android media and camera (part 2).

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
- Bind CameraX lifecycles cleanly to the owning Fragment or Activity lifecycle owner and release raw camera sessions inside onPause or onDestroy. Leaked camera handles lock hardware out for other apps and drain batteries silently.
- When video or camera `ImageAnalysis` callbacks omit explicit `imageProxy.close()` calls on early-return or error paths, the frame buffer pool exhausts within seconds and freezes the preview pipeline silently; wrap frame processing in `try { ... } finally { imageProxy.close() }`.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
