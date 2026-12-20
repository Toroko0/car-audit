---
id: technology/software/mobile/android-platform-apis-and-hardware
pillar: technology
subdomain: mobile
tags: ["android", "bluetooth", "nfc", "sensors", "location"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Platform APIs & Hardware

*Covers: Bluetooth/BLE, NFC, Sensors, Location, Telephony, USB, Wi-Fi, AppWidgets, and system services.*

## Map
- Map hardware/system service listeners, manifest permissions, and `PendingIntent`/widget updates.

## Simulate
- Simulate API 31+/34+ permission revocation, reboot resets, and background throttling.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unregistered callback | Missing unregister in lifecycle | Battery drain / Binder limit |
| Missing API 31+ permission | Legacy Bluetooth/Location call | `SecurityException` crash |

## Edge Cases
- Check `PackageManager` `<queries>` visibility and `RemoteViews` bitmap size caps.

## Personas
- **Privacy-Conscious User**: Grants approximate or one-time permissions and revokes them later.

## Line-Level & Implementation Checks
- Verify `gatt.close()`, `disableForegroundDispatch()`, and `removeLocationUpdates()` calls.

## Verification Commands
```bash
./gradlew lintDebug testDebugUnitTest
```

## Learned Edge Cases
- **[hasStableIds Optimization]**: Default false forces full rebind -> Return true and provide unique IDs to optimize ListView updates

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[BillingClient Missing acknowledgePurchase 3-Day Refund]**: Granting entitlement on `PurchasesUpdatedListener` without calling `BillingClient.acknowledgePurchase()` (for non-consumables/subscriptions) or `consumeAsync()` (for consumables) causes Google Play to automatically refund and revoke the purchase after 3 days -> Acknowledge or consume every `Purchase.PurchaseState.PURCHASED` item (when `!purchase.isAcknowledged`) via `acknowledgePurchase()` or backend verification before finalizing entitlement.
- **[Bitmap.recycle While Still Referenced by View or Canvas]**: Calling `Bitmap.recycle()` explicitly while an `ImageView`, `Canvas`, or `LruCache` still holds a reference throws `RuntimeException: Canvas: trying to use a recycled bitmap` -> Rely on GC on API 26+ (where pixel memory lives in native heap freed by `NativeAllocationRegistry`), or only call `recycle()` after detaching the `Bitmap` from all views and caches.
- **[setTargetDensity Scaling]**: Missing target density draws bitmap unscaled -> Always setTargetDensity(resources.displayMetrics) for raw bitmaps
- **[BluetoothGatt 133]**: Connecting without closing previous GATT causes 133 error -> Always call gatt.close() on disconnect
- **[BLE Scan Filters]**: Unfiltered background scans are dropped when screen turns off -> Always provide at least one ScanFilter for background scanning
- **[BluetoothAdapter enable]**: Silent enable is deprecated and fails on Android 13+ -> Use ACTION_REQUEST_ENABLE intent to prompt the user
- **[BluetoothGatt autoConnect High Latency]**: Passing autoConnect = true to BluetoothDevice.connectGatt() for immediate pairing causes connection timeouts and slow discovery on peripheral disconnects. -> Use autoConnect = false for fast initial connection attempts and reserve true for background reconnection.
- **[putSerializable Performance]**: Java Serialization is slow and bloated -> Implement Parcelable or use Kotlin @Parcelize for bundle data
- **[Android 13+ Type-Safe BundleCompat.getParcelable and ClassLoader]**: Using untyped `Bundle.getParcelable(String)` on API 33+ triggers deprecation/type-safety hazards during unmarshalling, while calling `BundleCompat.getParcelable(bundle, key, T::class.java)` on IPC/custom `Parcelable` bundles without setting `bundle.classLoader` throws `ClassNotFoundException` -> Use `BundleCompat.getParcelable(bundle, key, MyParcelable::class.java)` from `androidx.core.os` and explicitly assign `bundle.classLoader` before unmarshalling custom `Parcelable`s across process boundaries.
- **[Canvas saveLayer Offscreen Buffer Allocation in onDraw]**: Calling `Canvas.saveLayer()` or `saveLayerAlpha()` inside `View.onDraw()` allocates an offscreen GPU/render-target buffer on every frame, causing severe overdraw and frame drops during animations -> Pass tight `bounds` to `saveLayer(left, top, right, bottom, paint)`, prefer `View.setLayerType(LAYER_TYPE_HARDWARE, null)` during animations, or avoid `saveLayer()` when simple `Canvas.clipRect()` suffices.
- **[setLevel Max]**: Level ranges from 0 to 10000 -> Map progress percentages (0-100) to level range (0-10000)
- **[setColor Invalidate]**: Changing color doesn't trigger layout -> Explicitly call View.invalidate() if bounds depend on color (rare) or just redraw
- **[ShortcutManager Max]**: Pushing more shortcuts than getMaxShortcutCountPerActivity() throws -> Truncate dynamic shortcut list before setting
- **[Drawable Mutation Without mutate() Corrupts Shared ConstantState]**: Calling `setAlpha()`, `setTint()`, or `setColorFilter()` on a `Drawable` loaded from resources without first calling `drawable.mutate()` mutates the shared `ConstantState`, unexpectedly tinting or fading all other views using the same drawable resource -> Always call `drawable.mutate()` (or `DrawableCompat.wrap(drawable).mutate()`) before modifying alpha or color state.
- **[mutate Shared State]**: Changing Drawable tint affects all instances -> Call mutate() before modifying Drawable properties
- **[ExifInterface saveAttributes on InputStream Throws IOException]**: Constructing `ExifInterface(inputStream)` and calling `saveAttributes()` throws `IOException` because `InputStream`-backed instances are read-only -> Open a seekable `ParcelFileDescriptor` (`"rw"`) or local `File` path when modifying EXIF tags, and use `ExifInterface(inputStream)` only for read-only metadata extraction.
- **[FingerprintManager Deprecated]**: Lacks support for face/iris auth -> Migrate to AndroidX BiometricPrompt
- **[Foldable Posture Detection via WindowInfoTracker and FoldingFeature]**: Hardcoding screen aspect-ratio heuristics for foldables misses tabletop (`HALF_OPENED` + `HORIZONTAL`) and book postures and ignores hinge bounds -> Collect `WindowInfoTracker.getOrCreate(context).windowLayoutInfo(activity)` with `collectAsStateWithLifecycle()` and inspect `FoldingFeature.state`, `orientation`, `isSeparating`, and `bounds`.
- **[FragmentTransaction.commit() IllegalStateException After onSaveInstanceState]**: Committing a `FragmentTransaction` from an async callback (network, coroutine, listener) after the host `Activity` has executed `onSaveInstanceState()` throws `IllegalStateException: Can not perform this action after onSaveInstanceState` -> Guard fragment transactions with `Lifecycle.State.STARTED` / `repeatOnLifecycle`, or use `commitAllowingStateLoss()` only when dropping the post-save UI transition is acceptable.
- **[Fused Location Provider Priority Hazard]**: Improper handling of fused-location-provider-priority configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for fused-location-provider-priority.
- **[GestureDetector Missed Events Without ACTION_DOWN]**: Returning `false` from `View.onTouchEvent()` on `MotionEvent.ACTION_DOWN` (when the view is not `clickable`) causes the framework to stop delivering subsequent `ACTION_MOVE` and `ACTION_UP` events, silently breaking `GestureDetector` `onScroll`, `onFling`, and `onSingleTapConfirmed` -> Ensure `onTouchEvent()` returns `true` for `ACTION_DOWN` (or delegates to `gestureDetector.onTouchEvent(event)` with `onDown()` returning `true`).
- **[Glance ActionCallback]**: Callbacks crash if ActionCallback class isn't registered -> Extend ActionCallback and keep it public for reflection
- **[Glance AppWidget Bitmap Memory Limit]**: Rendering large remote bitmaps in GlanceAppWidget without downsampling exceeds RemoteViews memory limits and triggers TransactionTooLargeException. -> Downsample bitmaps to fit Glance WindowMetrics before passing to ImageProvider.
- **[GlanceAppWidget provideGlance Timeout]**: Performing slow network/DB I/O directly inside `GlanceAppWidget.provideGlance()` hits `TimeoutCancellationException` and leaves the widget blank; prefetch into `Room` via `CoroutineWorker` and call `provideContent {}` with cached state.
- **[setCornerRadii Length]**: Array must have exactly 8 values -> Pass float[8] (4 corners * x/y) to avoid ArrayIndexOutOfBounds
- **[Bitmap Recycle Crash]**: Drawing a recycled bitmap crashes the Canvas -> Ensure bitmap.isRecycled() is checked or let GC handle native allocation (API 26+)
- **[PorterDuff Hardware Support]**: Modes like DARKEN/LIGHTEN crash or glitch with hardware acceleration -> Fallback to software layer or use BlendModeCompat
- **[Handler Leak]**: Anonymous Runnable keeps Activity reference alive -> Remove callbacks (removeCallbacksAndMessages) in onDestroy
- **[HtmlCompat fromHtml Untrusted Input and ImageGetter]**: Passing unescaped or untrusted HTML to `HtmlCompat.fromHtml()` with a custom `Html.ImageGetter` that fetches remote URLs synchronously or without sanitization can trigger network-on-main-thread crashes or render unintended content -> Sanitize untrusted HTML before `HtmlCompat.fromHtml(html, HtmlCompat.FROM_HTML_MODE_COMPACT)`, and load `ImageGetter` drawables asynchronously off the main thread.
- **[In-App Updates]**: Implementing the FLEXIBLE update flow without unregisterListener -> Causes severe memory leaks if InstallStateUpdatedListener outlives the Activity; always unregister on destroy.
- **[Incomplete photo storage & URI permission cleanup]**: - **Incomplete photo storage & URI permission cleanup**: Deleting database records without unlinking physical image files on internal/external app storage and revoking persistable URI permissions leaks orphaned PII image files on disk.
- **[getPadding Accumulation]**: Insets add to child padding -> Subtract inset values if strict total padding is required
- **[WindowInsetsController EdgeToEdge Conflict]**: Manually hiding system bars via WindowInsetsControllerCompat.hide(WindowInsetsCompat.Type.systemBars()) can conflict with Jetpack's enableEdgeToEdge(), causing the bars to briefly flash or remain visible -> Remove enableEdgeToEdge() on screens that enforce strict immersive fullscreen modes.
- **[PendingIntent Mutability Flag Missing API 31]**: Creating PendingIntents for Intent filters and Choosers without FLAG_IMMUTABLE or FLAG_MUTABLE on Android 12+ throws IllegalArgumentException. -> Explicitly specify PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_MUTABLE on all PendingIntent instances.
- **[Intent getParcelableExtra Deprecated Untyped Overload]**: Calling `intent.getParcelableExtra(String)` on Android 13+ (API 33+) uses the deprecated untyped overload, which can throw `BadParcelableException` or fail type-safety checks -> Use `IntentCompat.getParcelableExtra(intent, key, MyParcelable::class.java)` (or `Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU` with `getParcelableExtra(key, Class)`).
- **[IPC `BadParcelableException` `ClassLoader` mismatch]**: - **IPC `BadParcelableException` `ClassLoader` mismatch**: Calling legacy `intent.getParcelableExtra(key)` across processes can deserialize with `BootClassLoader` and throw `BadParcelableException`; use `IntentCompat.getParcelableExtra(intent, key, MyClass::class.java)`.
- **[Deprecated JobIntentService Background Execution Failures on Modern Android]**: Relying on deprecated `androidx.core.app.JobIntentService` for deferrable background work risks background execution limit failures and unmaintained `JobScheduler` edge cases on Android 11+ -> Migrate `JobIntentService` tasks to Jetpack `WorkManager` (`OneTimeWorkRequest` / `CoroutineWorker`) for guaranteed, constraint-aware background execution.
- **[JVM target / source compatibility mismatch]**: - **JVM target / source compatibility mismatch**: Setting mismatched `sourceCompatibility` and `kotlinOptions.jvmTarget` causes `IncompatibleClassChangeError` or CI failures across JDKs; declare `kotlin { jvmToolchain(17) }` as a single source of truth.
- **[KeyguardManager requestDismissKeyguard Without Activity]**: Calling `KeyguardManager.requestDismissKeyguard(activity, callback)` (API 26+) when the `Activity` is not currently visible or is finishing silently fails or invokes `onDismissError()`, and using deprecated `KeyguardLock` fails on modern Android -> Call `requestDismissKeyguard()` only from a resumed `Activity` and handle `onDismissCancelled()`/`onDismissError()` gracefully.
- **[RSA Padding]**: PKCS1 padding is vulnerable -> Use OAEP padding for new RSA cipher implementations
- **[Keystore Hardware]**: Enforcing `setIsStrongBoxBacked(true)` without catching `StrongBoxUnavailableException` -> Crashes key generation on devices lacking dedicated Secure Elements; catch exception and fall back to standard TEE.
- **[KMP Main Dispatcher `runBlocking` deadlock]**: - **KMP Main Dispatcher `runBlocking` deadlock**: Calling `runBlocking` on the Main/UI thread while waiting for a shared KMP coroutine that dispatches to `Dispatchers.Main` causes an unrecoverable ANR/freeze; expose `suspend` functions or `Flow`s and collect asynchronously.
- **[setDrawableByLayerId Bounds]**: Replacement drawable loses bounds -> Call setBounds on the new drawable before replacing
- **[enableTransitionType CHANGING]**: Bounds changes aren't animated by default -> Explicitly enable LayoutTransition.CHANGING
- **[addLevel Overlap]**: Overlapping level ranges cause unpredictable rendering -> Ensure strictly non-overlapping min/max ranges
- **[TextView LinkMovementMethod Breaks Ellipsize and Clicks]**: Setting `textView.movementMethod = LinkMovementMethod.getInstance()` enables scrolling inside `TextView`, which breaks `android:ellipsize="end"` and consumes touch events so parent `OnClickListener`s on `RecyclerView` items stop firing -> Use `LinkMovementMethod` only when clickable spans are required, and use a custom `MovementMethod` or `TextView` click-forwarding when parent item clicks or `ellipsize` must remain intact.
- **[Location Criteria Accuracy Setting Hazard]**: Improper handling of location-criteria-accuracy-setting configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for location-criteria-accuracy-setting.
- **[Background Location]**: Requesting updates from background requires new permission -> Request ACCESS_BACKGROUND_LOCATION on API 29+
- **[FusedLocationProviderClient Callback Leak]**: Requesting location updates via FusedLocationProviderClient without removing LocationCallback in Activity onDestroy causes permanent activity memory leaks. -> Invoke fusedLocationClient.removeLocationUpdates(locationCallback) in lifecycle onDestroy.

