---
id: technology/software/mobile/compose-ui-and-state-part-2
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Compose Ui And State (Part 2)

*Covers: Additional edge cases overflowed from `compose-ui-and-state.md`.*

## Map
- Identify modules, entry points, and configuration relevant to compose ui and state (part 2).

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
- Mutating plain ArrayList instances stored inside remember blocks fails to notify the Compose snapshot system so UI rows remain frozen. Replace with immutable list copies inside State or SnapshotStateList.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Expose immutable list wrappers or stable key lambdas inside Jetpack Compose LazyColumn and state classes to avoid unnecessary full-list recompositions. Passing raw mutable collections prevents the Compose compiler from skipping unchanged rows.

