---
id: technology/software/mobile/push-notifications-and-lifecycle
pillar: technology
subdomain: software
tags: [push-notifications, apns, fcm, app-lifecycle, background-tasks]
file_types: ["*.kt", "*.java", "*.swift", "*.dart", "AndroidManifest.xml", "Info.plist"]
---
# Domain Playbook: Push Notifications & Lifecycle

*Covers: APNs/FCM token registration, notification payloads, silent push limits, background execution, cold-start routing, and opt-out hygiene.*

## Map
- **Token lifecycle**: App launch -> OS push token issued/rotated -> register `(device_id, user_id, token, platform, app_version)` -> handle invalid/unregistered callbacks (`410`/`Unregistered`).
- **Delivery channels**: Alert push (user-visible, notification channels on Android) vs silent/data push (OS-throttled background wake) vs in-app inbox.
- **Tap & routing handler**: Terminated (cold start), backgrounded (warm resume), and foreground (suppressed or in-app banner) states.
- **Background budget**: iOS `BGAppRefreshTask` / `30s` background limit; Android WorkManager & Doze/App Standby buckets.
- **Preference & frequency controls**: Server-side category preferences, quiet hours (user TZ), and collapse/deduplication keys.

## Simulate
- **Token rotation & multi-user device trace**: Log in User A on Device X, log out, log in User B on Device X; verify User A's `(device_id, token)` binding is detached on logout so User B never receives User A's private notifications.
- **Dead-token pruning check**: Send to `1,000` tokens where 15% return `Unregistered` / `NotRegistered`; verify push worker immediately deletes/deactivates invalid tokens instead of retrying them into FCM/APNs throttling.
- **Cold-start tap trace**: Force-quit app completely, send push with deep-link payload, tap notification; verify app initializes auth/router *before* navigating to target screen rather than dropping the payload on the floor.
- **Silent push & Doze resilience**: Turn on Low Power Mode / Android Doze and send 10 silent pushes; confirm critical state updates don't depend solely on silent push delivery (must reconcile on next foreground fetch).
- **Notification flood / collapse test**: Trigger 25 updates on the same chat/order in 10 seconds; verify `apns-collapse-id` / FCM `collapse_key` and server-side batching prevent 25 consecutive lock-screen chimes.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Token not unbound on user logout | Shared device or account switch | Private notifications (2FA, messages, payouts) sent to wrong user |
| Sending sensitive PII in push payload | Lock-screen preview enabled | Bank balances, medical details, or private DMs exposed on locked phone |
| Relying on silent push for critical sync | iOS Low Power Mode or Android Doze active | OS drops or delays silent pushes for hours; client misses updates |
| Ignoring `410 Unregistered` provider errors | Users uninstall app over months | Push worker wastes quota retrying dead tokens and gets rate-limited |
| Unhandled cold-start notification intent | User taps push when app is killed | App opens home screen instead of the linked item |
| Missing Android Notification Channels | Targeting Android 8+ without channel ID | Notifications silently dropped by OS with zero error |
| Sending synchronous push loop inside API tx | Alerting 500 group members on comment | API endpoint hangs for 20s and times out |

## Edge Cases
- **4 KB payload limit (APNs/FCM)**: Oversized JSON payloads (`> 4096 bytes`) fail silently or reject; pass compact IDs and fetch rich content in Notification Service Extension / on tap.
- **Sandbox vs Production APNs environment mismatch**: TestFlight/App Store uses prod APNs while Xcode debug builds use sandbox (`BadDeviceToken` if mixed).
- **Foreground notification suppression**: iOS/Android often hide system banners when app is foregrounded unless explicitly configured or rendered as an in-app toast.
- **Quiet-hours DST & travel timezone**: Scheduling "9 AM user local time" without updating stored `timezone` on app launch pings users at 3 AM during travel.
- **Rapid reinstall token race**: Uninstalling and reinstalling generates a new token before old token expires; key device records cleanly and prune duplicates.

## Personas
- **Shared-Phone Logout Switcher**: Logs out of Personal account and into Work account on one phone and watches lock-screen pushes.
- **Low-Power Doze Device**: Sits in a pocket at 12% battery with Battery Saver enabled for 6 hours.
- **Terminated-App Notification Tapper**: Force-swipes the app away, then taps an urgent push 10 minutes later.
- **Noisy Burst Event**: Receives 40 status updates in 30 seconds on a single tracked delivery.

## Line-Level & Implementation Checks
- **Token unbind on logout & `410` pruning**: Verify logout calls `unregisterPushToken(deviceId)` before clearing auth, and push senders delete tokens on `410`/`NotRegistered`/`Unregistered` provider responses.
- **Android 8+ channel & 13+ permission guards**: Check `NotificationCompat.Builder(context, CHANNEL_ID)` passes a registered channel ID, and `POST_NOTIFICATIONS` runtime permission is checked on API 33+ without crashing on denial.
- **Cold-start intent & deep-link buffering**: Verify `onNewIntent` and `getInitialNotification()` buffer pending notification routes until auth/navigation graph initialization completes.
- **No PII in push JSON & 4KB cap**: Confirm push payload builders send opaque `entity_id` + `type` (under `4096` bytes) rather than raw message bodies or balances.

## Verification Commands
- `./gradlew testDebugUnitTest lintDebug` — checks `NotificationChannel`, `POST_NOTIFICATIONS`, and cold-start intent handling.
- `pytest -q tests/push/` / `npm test` — verifies dead-token pruning (`410`) and payload size/PII assertions.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **NotificationCompat Missing Small Icon Crash**: Building a `NotificationCompat.Builder` without calling `setSmallIcon()` throws an `IllegalArgumentException` when `NotificationManager.notify()` is called -> Always define a valid drawable resource for `setSmallIcon()`.
- **Coroutines Lifecycle**: Using the deprecated `launchWhenResumed` API -> Suspends execution instead of cancelling the coroutine, wasting memory resources in the background; migrate to `repeatOnLifecycle(Lifecycle.State.RESUMED)`.
- **AlarmManager `BOOT_COMPLETED` Reboot Amnesia**: Scheduling `AlarmManager` alarms without a `BOOT_COMPLETED` `BroadcastReceiver` silently wipes all pending alarms on device reboot -> Register `ACTION_BOOT_COMPLETED` and reschedule active alarms from local DB on boot.
- **API 34+ FGS type omission crash**: Calling `ServiceCompat.startForeground(id, notification, 0)` without passing the exact `ServiceInfo.FOREGROUND_SERVICE_TYPE_*` on `targetSdk >= 34` throws `InvalidForegroundServiceTypeException`; pass the matching type flag explicitly.
- **FCM background `onMessageReceived` bypass**: Sending an FCM payload with a `notification` block while backgrounded/killed routes directly to the system tray and skips `onMessageReceived()`; use `data`-only payloads to guarantee callback execution.
- **Exact alarm revocation `SecurityException`**: Calling `AlarmManager.setExact()` on API 31+ after the user revokes "Alarms & reminders" in Settings crashes with `SecurityException`; check `canScheduleExactAlarms()` first and degrade to `setWindow()` or prompt for access.
- Spawning unstructured `Task` instances inside SwiftUI views without cancellation bindings leaks background work when views disappear -> Use `.task` modifier or structured observation.
- **API 34+ foreground service precondition crash**: Calling `startForeground()` on Android 14+ without exact matching manifest type/runtime permissions or while in restricted battery buckets throws `ForegroundServiceStartNotAllowedException`/`SecurityException`; wrap in `try-catch` and degrade gracefully.
- **registerReceiver Export**: API 33+ throws if export flag missing -> Add Context.RECEIVER_NOT_EXPORTED or RECEIVER_EXPORTED
