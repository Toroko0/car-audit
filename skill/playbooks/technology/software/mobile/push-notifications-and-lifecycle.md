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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **API 34+ foreground service precondition crash**: Calling `startForeground()` on Android 14+ without exact matching manifest type/runtime permissions or while in restricted battery buckets throws `ForegroundServiceStartNotAllowedException`/`SecurityException`; wrap in `try-catch` and degrade gracefully.
- **`CoroutineWorker` uninterruptible blocking I/O leak**: Performing legacy blocking Java I/O (e.g., `InputStream.read()`) inside `CoroutineWorker` ignores `CancellationException` on OS constraint loss; wrap blocking I/O in `runInterruptible { ... }` or check `ensureActive()`.
- **Notification channel immutability trap**: Modifying sound, vibration, or importance on an existing `NotificationChannel` in code is ignored by Android after creation; version channel IDs (e.g., `alerts_v2`) and delete the old channel.
- **Exact alarm revocation `SecurityException`**: Calling `AlarmManager.setExact()` on API 31+ after the user revokes "Alarms & reminders" in Settings crashes with `SecurityException`; check `canScheduleExactAlarms()` first and degrade to `setWindow()` or prompt for access.
- **FCM background `onMessageReceived` bypass**: Sending an FCM payload with a `notification` block while backgrounded/killed routes directly to the system tray and skips `onMessageReceived()`; use `data`-only payloads to guarantee callback execution.
- **`PendingIntent` extra overwrite collision**: Reusing the same `requestCode` (e.g., `0`) across multiple notification `PendingIntent`s causes OS caching to overwrite extras; use unique `requestCode` values with `FLAG_IMMUTABLE | FLAG_UPDATE_CURRENT`.
- **Android 15 `dataSync` foreground service 6-hour timeout crash**: Declaring `foregroundServiceType="dataSync"` on `targetSdk >= 35` without overriding `Service.onTimeout()` throws `ForegroundServiceDidNotStopInTimeException` after 6 hours in 24h; override `onTimeout()` to call `stopSelf()` immediately and migrate long transfers to `WorkManager`.
- **Android 12 Notification Trampoline Block**: Launching an Activity from a BroadcastReceiver or Service triggered by a notification action silently fails (Notification Trampoline). Fix: Launch the Activity directly via the notification's PendingIntent.
- **Android 13+ POST_NOTIFICATIONS Permission Gate for Foreground Services**: Launching a Foreground Service with notification display on Android 13+ (API 33+) without POST_NOTIFICATIONS runtime permission suppresses notification display and throws SecurityException on API 34+ -> Verify POST_NOTIFICATIONS permission with ContextCompat.checkSelfPermission before launching foreground services on API 33+.
- **Android 14+ Short Service Timeout Exception**: Declaring foregroundServiceType="shortService" on Android 14+ (API 34+) and exceeding the 3-minute runtime limit or calling startForeground() again throws ShortForegroundServiceTimeoutException -> Schedule a 3-minute timer to call stopSelf() before expiration, and avoid calling startForeground() again.
- **Accessibility Delegate Node Info Edge Case Audit**: Improper handling of accessibility-delegate-node-info configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for accessibility-delegate-node-info.
- **AccessibilityNodeInfo recycle**: Accessing node after recycle() throws exception -> Do not cache AccessibilityNodeInfo instances across events
