---
id: technology/software/mobile/push-notifications-and-lifecycle-part-4
pillar: technology
subdomain: mobile
tags: [push-notifications, apns, fcm, app-lifecycle, background-tasks]
file_types: ["*.kt", "*.java", "*.swift", "*.dart", "AndroidManifest.xml", "Info.plist"]
---
# Domain Playbook: Push Notifications And Lifecycle (Part 4)

*Covers: Additional edge cases overflowed from `push-notifications-and-lifecycle.md`.*

## Map
- Identify modules, entry points, and configuration relevant to push notifications and lifecycle (part 4).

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
- Calling setExact on AlarmManager in API 34+ without SCHEDULE_EXACT_ALARM permission throws SecurityException. Fix: Check canScheduleExactAlarms() before calling setExact and gracefully degrade to inexact alarms.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Starting a foreground service on API 34+ without specifying a valid type throws MissingForegroundServiceTypeException. Fix: Declare the specific
- Spawning unstructured `Task` instances inside SwiftUI views without cancellation bindings leaks background work when views disappear -> Use `.task` modifier or structured observation.
- Failing to unregister a dynamically registered BroadcastReceiver in the corresponding lifecycle teardown method (e.g., onStop or onDestroy) causes memory leaks and duplicate triggers. Fix: Always balance

