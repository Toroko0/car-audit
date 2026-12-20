---
id: technology/software/mobile/push-notifications-and-lifecycle-part-3
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-3", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Push Notifications And Lifecycle (Part 3)

*Covers: Additional edge cases overflowed from `push-notifications-and-lifecycle.md`.*

## Map
- Identify modules, entry points, and configuration relevant to push notifications and lifecycle (part 3).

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
- Do not assume `NotificationCompat.Builder.setOngoing(true)` makes a non-foreground-service notification non-dismissible on Android 14 (API 34+); handle user dismissal gracefully.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Set `setOnlyAlertOnce(true)` on `NotificationCompat.Builder` for ongoing progress notifications updated repeatedly via `NotificationManager.notify()`.
- Configure `NotificationChannel.importance` (such as `IMPORTANCE_HIGH`) on API 26+ in addition to `NotificationCompat.Builder.setPriority()` for pre-API 26 parity.
- Use a single-color alpha-channel vector or PNG drawable for `NotificationCompat.Builder.setSmallIcon()` on API 21+.
- Use `NotificationCompat.Builder.setSubText()` instead of the deprecated `setContentInfo()` for secondary header text in notifications.
- Schedule explicit `NotificationManager.cancel()` (via `AlarmManager` or `WorkManager`) on API below 26 when using `NotificationCompat.Builder.setTimeoutAfter(durationMs)` for auto-dismissal.
- Always pass the exact matching `tag` to `NotificationManager.cancel(tag, id)` when dismissing notifications posted via `notify(tag, id, notification)`.
- Instantiate a fresh `NsdManager.RegistrationListener` or `NsdManager.DiscoveryListener` for each `registerService()` or `discoverServices()` call instead of reusing a singleton or field instance.
- **[PackageManager.setComponentEnabledSetting Killing App Process Without DONT_KILL_APP]**: Calling `packageManager.setComponentEnabledSetting()` with `flags = 0` to toggle a `BroadcastReceiver` or `<activity-alias>` kills the host application process immediately -> Pass `PackageManager.DONT_KILL_APP` as the `flags` argument when toggling non-critical components dynamically to avoid terminating the active user session.
- **[Paging3 Cached In Memory State Hazard]**: Improper handling of paging3-cached-in-memory-state configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for paging3-cached-in-memory-state.
- **[Paging3 Invalid Paging Source Hazard]**: Improper handling of paging3-invalid-paging-source configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for paging3-invalid-paging-source.
- **[Paging3 Mediator Remote Refresh Retry Hazard]**: Improper handling of paging3-mediator-remote-refresh-retry configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for paging3-mediator-remote-refresh-retry.
- Always null-check the `PendingIntent?` returned by `PendingIntent.getBroadcast(..., FLAG_NO_CREATE)` (or `getActivity`/`getService`) before passing it to `AlarmManager.cancel()`.
- **[PendingIntent getBroadcast]**: Without FLAG_UPDATE_CURRENT, extras aren't updated on reuse -> Pass FLAG_UPDATE_CURRENT to replace intent extras
- **[PowerManager isPowerSaveMode Background Throttling]**: Running high-frequency polling, location updates, or heavy background syncs without checking `PowerManager.isPowerSaveMode` (and listening to `ACTION_POWER_SAVE_MODE_CHANGED`) leads to OS-enforced network restrictions and deferred jobs under Battery Saver -> Check `powerManager.isPowerSaveMode`, reduce background refresh cadence, and defer non-critical syncs when Battery Saver is active.
- Always pass a bounded timeout to `WakeLock.acquire(timeoutMs)` and pair it with `release()` inside a `finally` block.
- **[WakeLock Leak]**: Exception bypasses release() causing battery drain -> Always wrap WakeLock release() in a finally block
- **[ProcessLifecycleOwner Delayed ON_STOP Signal]**: Assuming `ProcessLifecycleOwner` dispatches `Lifecycle.Event.ON_STOP` immediately when the user backgrounds the app causes a ~700ms race window (intentional configuration-change debounce) where backgrounding logic or session locks may not run before process suspension -> Do not rely on `ProcessLifecycleOwner` for sub-second security locks or synchronous flush; use `ActivityLifecycleCallbacks` or `onStop()` on the foreground `Activity` when immediate detection is required.
- **[Notification RemoteInput Mutable PendingIntent Requirement]**: Attaching a `RemoteInput` (inline reply) to a notification action whose `PendingIntent` uses `FLAG_IMMUTABLE` on Android 12+ (API 31+) prevents the system from populating `RemoteInput.getResultsFromIntent(intent)`, causing inline replies to arrive `null` -> Use `PendingIntent.FLAG_MUTABLE` (and an explicit `Intent` targeting your `BroadcastReceiver` or `Service`) for `RemoteInput` actions, and check `getResultsFromIntent()` for `null`.
- Call `setPendingIntentTemplate()` on the App Widget collection container and `setOnClickFillInIntent()` on each item instead of `setOnClickPendingIntent()` on individual collection items.
- **[ScrollView fillViewport]**: Child view doesn't stretch to fill screen height -> Set android:fillViewport='true' on the ScrollView
- **[Sensor Event Queue Overflow Hazard]**: Improper handling of sensor-event-queue-overflow configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for sensor-event-queue-overflow.
- Always pair `SensorManager.registerListener()` with `SensorManager.unregisterListener()` in `onPause()` (or `DisposableEffect.onDispose` in Compose).
- **[BIND_ABOVE_CLIENT]**: Binding with ABOVE_CLIENT can cause UI thread starvation -> Use BIND_WAIVE_PRIORITY or 0 unless absolutely necessary
- **[Service Start Activity FLAG_NEW_TASK Requirement]**: Starting an Activity from a Service or BroadcastReceiver context without adding Intent.FLAG_ACTIVITY_NEW_TASK throws an AndroidRuntimeException -> Always append FLAG_ACTIVITY_NEW_TASK when the intent originates outside an Activity context.
- **[startForeground Timeout]**: Failing to call startForeground within 10s of startForegroundService crashes -> Call startForeground immediately in onCreate/onStartCommand
- **[Silent LMK & native crash blind spot]**: - **Silent LMK & native crash blind spot**: Relying only on `UncaughtExceptionHandler` misses OS Low Memory Killer kills, native `SIGSEGV`s, and ANRs; query `ActivityManager.getHistoricalProcessExitReasons()` on startup to log `REASON_LOW_MEMORY`, `REASON_ANR`, and `REASON_CRASH_NATIVE`.
- **[`START_STICKY` null `Intent` loop crash]**: - **`START_STICKY` null `Intent` loop crash**: Returning `Service.START_STICKY` restarts the service with a `null` `Intent` after OS memory kill, throwing `NullPointerException` if `intent.action` is read unchecked; use null-safe `intent?.action` or `START_REDELIVER_INTENT`.
- **[TextToSpeech Engine Shutdown Leak]**: Instantiating TextToSpeech engine without calling tts.shutdown() in Activity onDestroy causes native TTS service connection leaks. -> Call TextToSpeech.stop() and TextToSpeech.shutdown() inside lifecycle onDestroy.
- **[Text To Speech Language Availability Hazard]**: Improper handling of text-to-speech-language-availability configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for text-to-speech-language-availability.
- Always null-check `TileService.getQsTile()` before reading or updating tile state, as it returns `null` outside `onStartListening()`..`onStopListening()` or when the tile is not added to Quick Settings.
- **[Vibrator Amplitude Control Support Hazard]**: Improper handling of vibrator-amplitude-control-support configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for vibrator-amplitude-control-support.
- **[VibratorManager API 31 Deprecation]**: Accessing Context.VIBRATOR_SERVICE directly on Android 12+ (API 31) returns legacy Vibrator instead of system VibratorManager. -> Retrieve VibratorManager via context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) on API 31+.
- **[Vibrator Vibration Effect Composition Hazard]**: Improper handling of vibrator-vibration-effect-composition configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for vibrator-vibration-effect-composition.
- **[ViewModel Coroutines]**: viewModelScope cancels on clear -> Do not use viewModelScope for critical writes that must outlive the screen
- **[ViewModel Process Death State Loss Without SavedStateHandle.getStateFlow]**: Storing transient UI state (search queries, filters, selected IDs) only in `MutableStateFlow` inside a `ViewModel` survives configuration changes but is wiped on system-initiated process death -> Back lightweight UI state with `savedStateHandle.getStateFlow(key, initialValue)` so it persists in the `SavedStateRegistry` `Bundle` across process death.
- **[setOffscreenPageLimit Memory]**: High limit retains too many views -> Keep limit low (e.g. 1) and optimize Fragment lifecycle instead
- **[`ViewPager2` `FragmentStateAdapter` memory leak]**: - **`ViewPager2` `FragmentStateAdapter` memory leak**: Attaching a `FragmentStateAdapter` to `ViewPager2` inside a host `Fragment` without clearing `viewPager.adapter = null` in `onDestroyView()` leaks child fragments and view hierarchies; always clear `adapter = null` in `onDestroyView()`.
- **[VpnService establish]**: establish() returns null if VPN preparation was revoked -> Handle null ParcelFileDescriptor to avoid NPE
- **[Webview Asset Loader Security Hazard]**: Improper handling of webview-asset-loader-security configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for webview-asset-loader-security.
- Check `webView.canGoBack()` before calling `webView.goBack()` inside `OnBackPressedCallback`, and disable the callback (or delegate to the `Activity` or `NavController`) when `canGoBack()` is `false`.
- **[Webview Client Received Http Error Hazard]**: Improper handling of webview-client-received-http-error configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for webview-client-received-http-error.
- Remove `WebView` from its parent `ViewGroup` (`(webView.parent as? ViewGroup)?.removeView(webView)`) before calling `webView.destroy()`.
- **[Webview Geolocation Permissions Prompt Hazard]**: Improper handling of webview-geolocation-permissions-prompt configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for webview-geolocation-permissions-prompt.
- Call `webView.onPause()` and `webView.pauseTimers()` in `Activity.onPause()`, and pair them with `onResume()` and `resumeTimers()` in `onResume()`.
- Call `webView.saveState(outState)` in `onSaveInstanceState()` and `webView.restoreState(savedInstanceState)` when recreating a `WebView` across configuration changes.
- Call `webSettings.setDisplayZoomControls(false)` whenever enabling `webSettings.setBuiltInZoomControls(true)` on `WebView`.
- **[WifiManager WifiLock Missing Reference Counting and Release]**: Acquiring a `WifiManager.WifiLock` without calling `release()` in `finally` or `onDestroy()` keeps the Wi-Fi radio awake and drains battery, while calling `release()` more times than `acquire()` on a reference-counted lock throws `RuntimeException: WifiLock under-locked` -> Set `setReferenceCounted(false)` if idempotent acquire/release is needed, and guard `if (wifiLock.isHeld) wifiLock.release()` in teardown.
- **[Work Constraints]**: Scheduling heavy background work without setRequiresBatteryNotLow -> Causes jobs to run during critical battery states, harming user experience and triggering OS restrictions; always specify battery constraints for deferrable syncs.
- When dispatching push notifications via APNs, treating invalid device token HTTP 410 responses as retryable network errors causes message queue backup; remove expired tokens immediately upon HTTP 410 feedback.

