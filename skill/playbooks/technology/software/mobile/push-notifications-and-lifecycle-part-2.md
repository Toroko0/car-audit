---
id: technology/software/mobile/push-notifications-and-lifecycle-part-2
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Push Notifications And Lifecycle (Part 2)

*Covers: Additional edge cases overflowed from `push-notifications-and-lifecycle.md`.*

## Map
- Identify modules, entry points, and configuration relevant to push notifications and lifecycle (part 2).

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
- **[Compose Layout Modifier Measurement Hazard]**: Improper handling of compose-layout-modifier-measurement configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for compose-layout-modifier-measurement.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[Compose Remember Saveable Restoration Hazard]**: Improper handling of compose-remember-saveable-restoration configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for compose-remember-saveable-restoration.
- **[ConnectivityManager requestNetwork Timeout Unregistered Leak]**: Invoking ConnectivityManager.requestNetwork() without supplying a timeout parameter or unregistering callback instances -> Specify 	imeoutMs in network requests or explicitly unregister NetworkCallback instances in onStop to prevent background IPC leaks.
- **[Content Observer Register Content Uri Hazard]**: Improper handling of content-observer-register-content-uri configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for content-observer-register-content-uri.
- **[Content Provider File Provider Authority Hazard]**: Improper handling of content-provider-file-provider-authority configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for content-provider-file-provider-authority.
- **[Content Resolver Bulk Insert Perf Hazard]**: Improper handling of content-resolver-bulk-insert-perf configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for content-resolver-bulk-insert-perf.
- **[ContentResolver ContentObserver Memory Leak Without Lifecycle Unregistration]**: Calling `contentResolver.registerContentObserver()` without a matching `unregisterContentObserver()` leaks the observer (and any captured Activity/Fragment) because `ContentResolver` holds a strong reference -> Pair `registerContentObserver()` in `onResume()` with `unregisterContentObserver()` in `onPause()`, or wrap it in `callbackFlow { ... awaitClose { unregisterContentObserver(observer) } }`.
- Always pair `Context.bindService()` with a matching `Context.unbindService()` in `onStop()` or `onDestroy()` (guarded by a bound-state flag).
- **[getSystemService Null]**: Returns null if service not found -> Wrap cast in Objects.requireNonNull() or handle null check explicitly
- **[registerReceiver Export]**: API 33+ throws if export flag missing -> Add Context.RECEIVER_NOT_EXPORTED or RECEIVER_EXPORTED
- Always call `countDownTimer.cancel()` in `onDestroy()` (or `DisposableEffect.onDispose` in Compose) when starting a `CountDownTimer`.
- **[DisplayManager DisplayListener Unregister Leak]**: Registering DisplayManager.registerDisplayListener() without unregistering on component destruction -> Unregister display listeners in onStop or onDestroy to prevent activity context leaks across display metrics or orientation updates.
- **[Service Lifecycle]**: Foreground Services missing onTimeout or STOP_REASON handling in Android 14+ -> Services crash with ANRs when system forcibly stops them; always handle Service.STOP_REASON_ appropriately.
- **[Flow collectAsState Background Resource Leak]**: Collecting Flows in Compose using standard collectAsState() instead of collectAsStateWithLifecycle() keeps upstream flows active when app is backgrounded. -> Use collectAsStateWithLifecycle(minActiveState = Lifecycle.State.STARTED) for all UI flow collections.
- **[Foreground Service Start Not Allowed Hazard]**: Improper handling of foreground-service-start-not-allowed configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for foreground-service-start-not-allowed.
- **[Foreground service `stopForeground` boolean flag deprecation]**: - **Foreground service `stopForeground` boolean flag deprecation**: Calling deprecated `stopForeground(true/false)` on API 33+ causes inconsistent notification detachment/removal; migrate to `ServiceCompat.stopForeground(service, STOP_FOREGROUND_REMOVE)` or `STOP_FOREGROUND_DETACH`.
- Always pair `FusedLocationProviderClient.requestLocationUpdates()` with `removeLocationUpdates(callback)` in `onPause()` or `onStop()` (or `DisposableEffect.onDispose` in Compose).
- **[HandlerThread quit]**: quit() drops pending messages abruptly -> Use quitSafely() to allow scheduled messages to process before thread terminates
- **[Hilt Assisted Inject Factory Binding Hazard]**: Improper handling of hilt-assisted-inject-factory-binding configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for hilt-assisted-inject-factory-binding.
- **[Hilt Binds Optional Dependency Hazard]**: Improper handling of hilt-binds-optional-dependency configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for hilt-binds-optional-dependency.
- **[Hilt Component Builder Scope Hazard]**: Improper handling of hilt-component-builder-scope configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for hilt-component-builder-scope.
- **[Hilt Entry Point Injection Missing Hazard]**: Improper handling of hilt-entry-point-injection-missing configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for hilt-entry-point-injection-missing.
- **[Intent Chooser Target Package Filter Hazard]**: Improper handling of intent-chooser-target-package-filter configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for intent-chooser-target-package-filter.
- **[FLAG_ACTIVITY_NEW_TASK Context]**: Starting activity from Service/Application context crashes -> Add FLAG_ACTIVITY_NEW_TASK to intent
- **[Intent Redirection Component Security Hazard]**: Improper handling of intent-redirection-component-security configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for intent-redirection-component-security.
- **[jobFinished needsReschedule]**: Passing true triggers immediate backoff loop -> Pass false unless network failure strictly requires a retry
- **[Coroutines Lifecycle]**: Using the deprecated `launchWhenResumed` API -> Suspends execution instead of cancelling the coroutine, wasting memory resources in the background; migrate to `repeatOnLifecycle(Lifecycle.State.RESUMED)`.
- **[Location Geofence Transition Intent Hazard]**: Improper handling of location-geofence-transition-intent configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for location-geofence-transition-intent.
- **[Location Settings Resolution Result Hazard]**: Improper handling of location-settings-resolution-result configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for location-settings-resolution-result.
- Pass an explicit `Looper` (such as `Looper.getMainLooper()`) or an `Executor` to `LocationManager.requestLocationUpdates()` when calling from a background thread.
- **[MediaMuxer Stop]**: Calling stop() before start() completes throws exception -> Ensure Muxer is successfully started before stopping
- **[MediaPlayer IllegalState]**: setDataSource requires IDLE state -> Call reset() before calling setDataSource on a reused MediaPlayer
- Clear `mediaPlayer.setOnCompletionListener(null)` before calling `reset()` or `release()` during track switching or teardown.
- Clear `MediaPlayer` listeners (`setOnPreparedListener(null)`) before calling `release()` when tearing down an in-flight `prepareAsync()`.
- Declare `android.permission.WAKE_LOCK` in `AndroidManifest.xml` whenever calling `mediaPlayer.setWakeMode(context, PowerManager.PARTIAL_WAKE_LOCK)`.
- **[MediaSession Wear/Auto Blank Screen Trap]**: - **MediaSession Wear/Auto Blank Screen Trap**: Initializing `MediaSession` without `PlaybackStateCompat.ACTION_PLAY_PAUSE` or `MediaMetadata` duration/title/artwork causes Android Auto, Wear OS, and car stereos to show blank or unresponsive controls -> Populate `METADATA_KEY_DURATION`, `METADATA_KEY_TITLE`, artwork, and explicit play/pause actions.
- **[Navigation Custom Navigator Type Hazard]**: Improper handling of navigation-custom-navigator-type configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for navigation-custom-navigator-type.
- **[Navigation Deeplink Builder Intent Hazard]**: Improper handling of navigation-deeplink-builder-intent configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for navigation-deeplink-builder-intent.
- **[Navigation Nested Graph State Loss Hazard]**: Improper handling of navigation-nested-graph-state-loss configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for navigation-nested-graph-state-loss.
- **[Nfc Adapter Enable Foreground Dispatch Hazard]**: Improper handling of nfc-adapter-enable-foreground-dispatch configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for nfc-adapter-enable-foreground-dispatch.
- **[NFC Foreground Dispatch]**: Leaving dispatch active in background crashes -> Call disableForegroundDispatch in Activity.onPause()
- **[Nfc Ndef Record Parsing Exception Hazard]**: Improper handling of nfc-ndef-record-parsing-exception configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for nfc-ndef-record-parsing-exception.
- **[NotificationChannelGroup Deletion Android 14]**: Deleting notification channel groups without verifying associated channels causes system notification manager inconsistency on API 34+. -> Delete all child notification channels before removing NotificationChannelGroup via NotificationManager.
- **[Notification Channel Group Overwrite State Loss]**: Calling NotificationManager.createNotificationChannelGroup() on an already existing group ID with modified properties (like a new name) resets user-modified channel configurations tied to that group on some OEM implementations -> Check NotificationManager.getNotificationChannelGroups() and only create/update the group if it doesn't exist or if a critical localized name change is required.
- Always call `setMediaSession(session.sessionToken)` on `Notification.MediaStyle` (or `MediaStyleNotificationHelper.MediaStyle`) when posting a media playback notification.
- **[Notification Messaging Style Data Hazard]**: Improper handling of notification-messaging-style-data configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for notification-messaging-style-data.
- **[NotificationCompat Missing Small Icon Crash]**: Building a `NotificationCompat.Builder` without calling `setSmallIcon()` throws an `IllegalArgumentException` when `NotificationManager.notify()` is called -> Always define a valid drawable resource for `setSmallIcon()`.
- Always pair `NotificationCompat.Builder.setGroupSummary(true)` with `setGroup(groupKey)` using the exact same `groupKey` as the child notifications.
- Set `setAutoCancel(true)` on `NotificationCompat.Builder` whenever attaching `setContentIntent(pendingIntent)` to a tappable notification.
- Set `NotificationCompat.Builder.setCategory()` (such as `CATEGORY_CALL`, `CATEGORY_ALARM`, or `CATEGORY_MESSAGE`) on time-sensitive notifications so Do Not Disturb priority allowlists can permit them.

