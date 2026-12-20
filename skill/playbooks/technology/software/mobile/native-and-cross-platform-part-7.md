---
id: technology/software/mobile/native-and-cross-platform-part-7
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-7", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Native And Cross Platform (Part 7)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 7).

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
- **[RenderEffect Blur]**: Passing 0 or negative radius to createBlurEffect throws -> Clamp blur radius to > 0 before applying

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[RenderScript Deprecated]**: Removed in Android 12 -> Migrate to Vulkan Compute or OpenGL ES shaders for image processing
- **[getColor Deprecated]**: Ignores modern themes -> Migrate to ContextCompat.getColor(context, id)
- **[getIdentifier Performance]**: String lookups are extremely slow -> Cache IDs or use reflection (R.id.class.getField) if dynamic lookups are needed
- **[ResourcesCompat getFont Main-Thread Blocking I/O]**: Calling synchronous `ResourcesCompat.getFont(context, fontResId)` on the main thread for downloadable fonts or large font families blocks the UI thread on disk or IPC I/O -> Use the asynchronous `ResourcesCompat.getFont(context, fontResId, fontCallback, handler)` overload for downloadable fonts, or pre-load bundled fonts off the main thread.
- **[ReviewManager Quota-Throttled No-Op Flow]**: Assuming `ReviewManager.launchReviewFlow()` always displays a rating dialog or indicates whether the user submitted a review leads to broken UX when Play Store quota throttling silently completes the `Task` as a no-op -> Never gate rewards, navigation, or "already reviewed" flags on `launchReviewFlow()` completion, and avoid prompting on every session.
- **[setColor StateList]**: Single color ripple loses pressed state -> Use ColorStateList to define pressed vs default ripple colors
- Invoking RoleManager createRequestRoleIntent on API 29+ without verifying isRoleAvailable throws IllegalArgumentException for unsupported roles. Query isRoleAvailable before launching role request intent.
- **[setFromDegrees Pivot]**: Default pivot is top-left (0,0) -> Set pivotX and pivotY to 50% for center rotation
- **[setLevel Zero]**: Level 0 makes the drawable invisible -> Set level > 0 (e.g. 10000 for 100% scale) to display
- **[ScaleGestureDetector Unclamped ScaleFactor]**: Applying `ScaleGestureDetector.getScaleFactor()` directly to a view or matrix without clamping or guarding against `<= 0`, `NaN`, or extreme spikes during rapid multi-pointer transitions can invert or collapse the transform matrix -> Clamp `getScaleFactor()` to a safe `[minScale, maxScale]` range and ignore non-finite or non-positive values before updating transform state.
- **[ScaleGestureDetector onScale Return True]**: Returning `false` from `ScaleGestureDetector.onScale()` prevents resetting `scaleFactor` and causes exponential zoom jumps; return `true` once the scale delta is consumed.
- **[Sensor Latency]**: Non-zero maxReportLatency batches events in hardware -> Set maxReportLatencyUs to 0 for real-time sensor processing
- **[SensorManager UnregisterListener Missing]**: Registering SensorEventListener with SensorManager.registerListener() in onResume without unregistering in onPause causes continuous hardware polling and severe battery drain. -> Call sensorManager.unregisterListener(listener) in Activity.onPause.
- **[Step Counter Reset]**: Value resets to 0 on device reboot -> Persist last known value and detect drops to calculate relative steps
- Caching SensorManager getSensorList results in static fields retains system service context across multi-user switching. Obtain fresh Sensor references via context getSystemService on demand.
- Always null-check the `Sensor?` returned by `sensorManager.getDefaultSensor(type)` before calling `registerListener()`.
- **[Shader Matrix]**: Setting a matrix with 0 scale creates invalid transform -> Ensure scale > 0 to prevent rendering artifacts or black regions
- **[getPaint Modification]**: Modifying paint without invalidation doesn't render -> Call invalidateSelf() after modifying paint
- **[`ShortcutManager` dynamic count limit crash]**: - **`ShortcutManager` dynamic count limit crash**: Calling `setDynamicShortcuts()` without capping to `shortcutManager.maxShortcutCountPerActivity` throws `IllegalArgumentException` on stricter OEM launchers; slice the list to `maxCount` before publishing.
- Calling ShortcutManager reportShortcutUsed with an unregistered dynamic or pinned shortcut ID on API 25+ fails silently. Verify shortcut ID exists in getDynamicShortcuts before reporting usage.
- **[Pinned Shortcuts Backward Compatibility via ShortcutManagerCompat]**: Calling platform `ShortcutManager.requestPinShortcut()` directly requires API 26+ and fails to check launcher support, whereas `ShortcutManagerCompat.requestPinShortcut()` handles API <= 25 fallback -> Check `ShortcutManagerCompat.isRequestPinShortcutSupported(context)` first and use `ShortcutManagerCompat.requestPinShortcut()` with `PendingIntent.FLAG_IMMUTABLE` for the result callback.
- **[make Anchor Hierarchy]**: Snackbar needs a suitable parent (CoordinatorLayout) -> Pass the correct root view to Snackbar.make()
- **[SnapHelper Re-Attach Throws IllegalStateException]**: Calling `SnapHelper.attachToRecyclerView(recyclerView)` on a `RecyclerView` that already has an `OnFlingListener` attached (such as during `Fragment` view recreation or adapter re-binding) throws `IllegalStateException: An instance of OnFlingListener already set` -> Call `snapHelper.attachToRecyclerView(null)` in `onDestroyView()` or before re-attaching a `SnapHelper`.
- **[SoundPool Play Before Load Complete]**: Calling `soundPool.play(soundId, ...)` immediately after `soundPool.load()` before async decoding completes silently drops the sound; attach `setOnLoadCompleteListener` and call `play()` only after the callback fires.
- **[SoundPool Play Before OnLoadCompleteListener]**: Calling `SoundPool.play()` immediately after `SoundPool.load()` without waiting for `SoundPool.OnLoadCompleteListener.onLoadComplete()` silently fails (returning stream ID `0`) because audio decoding is asynchronous -> Track loaded `soundId` values in `OnLoadCompleteListener` (checking `status == 0`) before calling `play()`, and call `SoundPool.release()` on lifecycle teardown.
- **[Spannable Overlap]**: Default flags expand spans when text is inserted -> Use SPAN_EXCLUSIVE_EXCLUSIVE to prevent spans from leaking to new text
- **[SpannableStringBuilder setSpan Bounds Clamp]**: Calling `SpannableStringBuilder.setSpan()` with unvalidated `start`/`end` indices throws `IndexOutOfBoundsException` on shorter localized text; clamp indices to `0..length` and guard `start < end`.
- **[SparseArray Forward Iteration removeAt Skips Elements]**: Calling `sparseArray.removeAt(i)` inside a forward `for (i in 0 until sparseArray.size())` loop shifts subsequent indices left, causing the next element to be skipped and risking `IndexOutOfBoundsException` if `size()` is cached -> Iterate backward (`for (i in sparseArray.size() - 1 downTo 0)`) when calling `removeAt(i)`.
- **[SpeechRecognizer Main-Thread and Service Leak]**: Calling `SpeechRecognizer.createSpeechRecognizer()` from a background thread throws `RuntimeException`, and omitting `SpeechRecognizer.destroy()` on teardown leaks the bound `RecognitionService` connection -> Check `SpeechRecognizer.isRecognitionAvailable(context)` first, invoke `createSpeechRecognizer()` and `startListening()` on the main thread, and call `destroy()` in `onDestroy()`.
- **[Splash Screen infinite freeze trap]**: - **Splash Screen infinite freeze trap**: Holding `SplashScreen.setKeepOnScreenCondition` until an async network/auth call finishes hangs the app forever if an error path never flips the flag; enforce a hard timeout fallback and clear the flag in all `catch` blocks.
- **[SplashScreen setKeepOnScreenCondition Infinite Hang]**: Passing a `KeepOnScreenCondition` to `SplashScreen.setKeepOnScreenCondition()` that depends on an un-timed network call or a state flag that is never reset on error keeps the splash screen frozen indefinitely -> Gate `setKeepOnScreenCondition()` on a fast local initialization state with a bounded timeout, and ensure error/fallback paths flip the condition to `false`.
- **[Dynamic Feature Module ResourcesMissing / ClassNotFoundException Without SplitCompat.installActivity()]**: Launching an `Activity` inside a newly downloaded Play Feature Delivery dynamic module without calling `SplitCompat.installActivity(this)` in `attachBaseContext()` (and `SplitCompat.install()` in `Application`) fails to load split code and resources -> Override `attachBaseContext(base)` in dynamic-feature activities to call `SplitCompat.installActivity(this)` after `super.attachBaseContext(base)`.
- **[StaggeredGridLayoutManager Stale Span Assignments]**: Updating or prepending items in a `RecyclerView` using `StaggeredGridLayoutManager` without calling `invalidateSpanAssignments()` leaves gaps at the top of columns or causes items to jump during scroll -> Call `layoutManager.invalidateSpanAssignments()` when item heights or leading items change, and set `gapStrategy = StaggeredGridLayoutManager.GAP_HANDLING_NONE` if unwanted column-swapping occurs.
- **[`StateFlow` one-time event re-delivery trap]**: - **`StateFlow` one-time event re-delivery trap**: Emitting navigation or snackbar events via `StateFlow` re-delivers the last event on rotation/resubscription; use `Channel<UIEvent>(Channel.BUFFERED)` exposed via `receiveAsFlow()`.
- **[addState Order]**: Default state catches all -> Add specific states (e.g. state_pressed) before default empty state array
- **[DocumentFile fromTreeUri]**: Using fromSingleUri for a tree URI fails directory operations -> Use fromTreeUri for ACTION_OPEN_DOCUMENT_TREE results
- **[SurfaceHolder lockCanvas Render Thread Join]**: Calling `SurfaceHolder.lockCanvas()` from a background render thread after `surfaceDestroyed()` throws `IllegalArgumentException` or deadlocks; stop and `join()` the render thread synchronously inside `surfaceDestroyed()`.
- **[setZOrderOnTop Overlap]**: Z-order on top obscures UI overlays -> Disable ZOrderOnTop if dialogs or menus overlay the surface
- **[`SurfaceView` Z-order transparency hole]**: - **`SurfaceView` Z-order transparency hole**: Embedding `SurfaceView` (default in Media3 `PlayerView`) punches a transparent hole through Compose/View overlays; use `surface_type="texture_view"` for UI overlays or `setZOrderMediaOverlay(true)` for stacked surfaces.
- **[setRefreshing Listener]**: Programmatic setRefreshing doesn't trigger listener -> Call onRefresh() manually if starting programmatic refresh
- **[addTab CustomView]**: setCustomView overrides default text/icon -> Configure custom view fully, standard setText will be ignored
- **[TabLayoutMediator Missing detach on DestroyView]**: Calling `TabLayoutMediator(tabLayout, viewPager) { ... }.attach()` in a `Fragment` without calling `mediator.detach()` in `onDestroyView()` leaves `ViewPager2` and `TabLayout` observers registered across view recreation -> Store the `TabLayoutMediator` instance and call `detach()` in `onDestroyView()` before nulling view bindings.
- **[SmsManager Length]**: Message > 160 chars fails to send -> Use divideMessage() and sendMultipartTextMessage() for long payloads
- Calling TelephonyManager methods inside VisualVoicemailService onCellServiceConnected without READ_PHONE_STATE permission on multi-SIM devices throws SecurityException. Validate active subscription ID and permissions first.
- **[Deprecated PhoneStateListener Migration to TelephonyCallback (API 31+)]**: Using deprecated `PhoneStateListener` and `TelephonyManager.listen()` on Android 12+ (API 31+) exposes privacy-restricted phone-number callbacks and triggers deprecation/permission issues -> Gate on `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` and use `telephonyManager.registerTelephonyCallback(executor, callback)` with modular `TelephonyCallback.CallStateListener` (and `unregisterTelephonyCallback()` on teardown).
- **[DynamicLayout Performance]**: Very long Spannable updates stall UI thread -> Use PrecomputedText or paginate large editable text blocks
- **[formatFileSize Locale]**: Uses device locale (e.g. comma decimals) causing parsing errors -> Use specific Locale format if machine parsing is needed later
- **[StaticLayout maxLines]**: Truncation doesn't automatically append ellipsis -> Explicitly setEllipsize() if you need visual indicator of truncated text
- **[URLSpan Intents]**: Clicking unhandled protocol throws exception -> Subclass URLSpan to catch ActivityNotFoundException or sanitize links

