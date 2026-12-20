---
id: technology/software/mobile/native-and-cross-platform
pillar: technology
subdomain: software
tags: [ios, android, react-native, flutter, permissions]
file_types: ["*.kt", "*.java", "*.swift", "*.m", "*.mm", "*.dart", "AndroidManifest.xml", "Info.plist"]
---

# Domain Playbook: Native & Cross-Platform

*Covers: iOS/Android app architecture, React Native/Flutter bridge behavior, runtime permissions, deep linking, OS kill recovery, and app store compliance.*

## Map

- **Platform boundary**: Shared JS/Dart domain logic vs native modules (camera, biometrics, BLE, Keychain/Keystore, background tasks).
- **Permission & privacy flow**: Pre-prompt rationale -> OS runtime request -> granted / denied / "Ask Every Time" / Settings deep-link recovery.
- **Navigation & deep linking**: Universal Links (iOS AASA) / App Links (Android `assetlinks.json`) -> cold-start auth gate -> target screen + Back stack.
- **Process death & state restoration**: Android OS killing backgrounded activity under memory pressure while keeping navigation stack.
- **Release & compatibility matrix**: Min OS versions, 64-bit ABI, store review rules (IAP, account deletion, privacy manifests), and OTA update safety.

## Simulate

- **Permission denial & revocation trace**: Deny camera/location permanently, then revoke another permission in OS Settings while app is backgrounded (on Android, revoking triggers process restart); verify clean fallback UI with "Open Settings" button instead of crash or infinite spinner.
- **Android process-death simulation**: Enable "Don't keep activities" / kill app process via `adb shell am kill` while mid-form on screen #3; resume app and verify view state restores or restarts gracefully without `NullPointerException` on uninitialized singletons.
- **Cold-start deep-link trace**: Tap a universal link (`app.example.com/orders/42`) while logged out and app fully terminated; verify app preserves intended route across login/biometric unlock and lands on `/orders/42` with working Back button.
- **Force-upgrade & N-3 API check**: Simulate an un-updated `v1.0` binary from 9 months ago hitting current backend; verify graceful schema compatibility or non-blocking/hard upgrade gate controlled by remote config.
- **Low-end 2 GB RAM device check**: Scroll image-heavy feeds on a budget Android device (`<= 2 GB` RAM); verify image downsampling (`max_decode_px`), flat view hierarchy, and zero main-thread bridge congestion.

## Typical Failures

| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Assuming in-memory singletons survive backgrounding | OS reclaims RAM while user checks SMS/2FA | App crashes with null user/session on resume |
| Requesting all OS permissions on first launch | User sees 4 system popups before seeing value | High denial rate; iOS blocks re-prompting permanently |
| Storing tokens in `AsyncStorage`/`SharedPreferences` | Rooted device or backup extraction | Plaintext credentials leaked; fails mobile security audit |
| Unbounded bridge calls in scroll/animation loop | React Native JS->Native JSON marshaling at 60Hz | Dropped frames (`< 20 fps`), sluggish gestures, ANR/watchdog kills |
| Missing in-app account deletion & IAP compliance | App Store / Play Store submission | Guaranteed store rejection (`Guideline 5.1.1(v)` / `3.1.1`) |
| Shipping breaking native change via JS OTA update | CodePush/EAS Update targets old native binary | Immediate startup crash for users who haven't updated via store |
| Hardcoded safe-area / fixed-pixel layouts | Notches, Dynamic Island, foldables, font scaling | Clipped buttons, overlapping status bars, unreadable text |

## Edge Cases

- **Biometric enrollment change & `ON_STOP` race**: User adds a new fingerprint/FaceID (`KeyPermanentlyInvalidatedException`) or system biometric/file-picker dialogs fire `ON_STOP`/`ON_PAUSE`, desynchronizing auth flags -> fall back to password login and guard auto-lock with `isChangingConfigurations`.
- **iOS Universal Link & Android App Links redirects**: Redirecting a deep link through a tracker domain or serving `/.well-known/assetlinks.json` via 301/302 (or without `application/json`) breaks OS verification and opens the browser.
- **Android 13+/14+/15+ platform changes**: Missing `POST_NOTIFICATIONS`, declared `foregroundServiceType`, `ACCESS_BACKGROUND_LOCATION` requested alongside foreground location, or Android 15 edge-to-edge `WindowInsets` / 16KB ELF page alignment (`NDK 27+`) causes crashes or obscured UI.
- **Dynamic font scaling & TalkBack list focus**: Fixed-height buttons truncate at `200%` text; `notifyDataSetChanged()` in `RecyclerView` or missing `key` in Compose `LazyColumn` snaps TalkBack focus to the top (use `DiffUtil` or stable keys).
- **Keychain persistence across iOS reinstall**: iOS Keychain survives app uninstall; fresh install may read stale auth tokens from prior install unless cleared on first-run flag.
- **Async API 33+ Callback Timeouts**: Wrapping callback-based framework APIs (`Geocoder.GeocodeListener`) in `suspendCancellableCoroutine` with `withTimeoutOrNull` leaks continuation references unless unregistered in `invokeOnCancellation`.

## Personas

- **Permission-Denying Privacy User**: Taps "Don't Allow" on every popup and revokes location in OS Settings mid-session.
- **2 GB Budget Android Under Memory Pressure**: Switches out to WhatsApp for 2FA code while Android kills the app process in the background.
- **Cold-Start Deep-Linker**: Opens an email link while logged out and app force-closed.
- **App Store Reviewer**: Tests account deletion flow, external payment links, and IPv6-only network compatibility.

## Line-Level & Implementation Checks

- **Coroutine, Flow & Compose lifecycle hygiene**: Verify `suspendCancellableCoroutine` unregisters listeners in `invokeOnCancellation`, `catch (e: CancellationException)` rethrows `e`, Flows collect via `repeatOnLifecycle(STARTED)`, and Compose `LaunchedEffect` uses `rememberUpdatedState` for volatile callbacks.
- **Secure storage, clipboard & locale hygiene**: Check auth tokens use `EncryptedSharedPreferences`/Keychain (never `AsyncStorage`/`SharedPreferences`), sensitive clipboards set `ClipDescription.EXTRA_IS_SENSITIVE`, and machine-to-machine `String.format()` calls pass `Locale.US`.
- **OkHttp `Authenticator` & archive/stream bounds**: Verify `Authenticator` checks `response.priorResponse?.code == 401` (or refresh URL) to prevent infinite 401 loops; `ContentResolver.openInputStream` streams in bounded chunks via `.use {}` and `openOutputStream(uri, "wt")` truncates SAF overwrites.
- **Hardware & UI resource cleanup**: Confirm `WebView.destroy()` runs in `onDestroy()`, `ExoPlayer.release()` runs in `onStop()`/`onPause()`, `BluetoothGatt.close()` runs on `STATE_DISCONNECTED`, and `ProcessCameraProvider.unbindAll()` precedes `bindToLifecycle()`.

## Verification Commands

- `./gradlew testDebugUnitTest lintDebug` — runs Android unit tests, coroutine/lifecycle lint, and manifest checks.
- `xcodebuild test -scheme App -destination 'platform=iOS Simulator,name=iPhone 15'` (or `flutter test` / `npm test`) — runs iOS/cross-platform unit tests.

## Learned Edge Cases

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **ContentResolver URI stream memory multiplication**: Reading large shared file URIs via `ContentResolver.openInputStream` into intermediate byte buffers before UTF-8 decoding doubles heap allocation and triggers OOM on low-RAM budget devices.
- **MediaStore pending flag & write transactionality**: Writing media to Android `MediaStore` without setting `IS_PENDING = 1` during stream copy and deleting orphan URIs on error leaks corrupted 0-byte files into the user gallery.
- **DocumentProvider overwrite truncation (`"wt"`)**: Calling `ContentResolver.openOutputStream(uri)` without `"wt"` mode when overwriting an existing SAF document leaves trailing bytes from the prior file; pass `"wt"` and enforce size bounds.
- **16KB page size native ELF alignment crash**: Bundling `.so` libraries built with older NDKs on Android 15 16KB page-size devices causes fatal `UnsatisfiedLinkError` on launch; recompile with NDK 27+ or `-Wl,-z,max-page-size=16384`.
- **Android 15 mandatory edge-to-edge obscuration**: Targeting `targetSdk = 35` forces edge-to-edge rendering system-wide, drawing bottom bars or inputs behind system gesture bars/IME unless `WindowInsetsCompat` or `Modifier.windowInsetsPadding()` is applied.
- **Hilt `@ApplicationContext` window token crash**: Injecting `@ApplicationContext` into UI-showing singletons throws `WindowManager$BadTokenException`; inject `@ActivityContext` in Activity-scoped classes or emit UI events via Flows.
- **In-App Updates stuck in `DOWNLOADED` limbo**: Using `FLEXIBLE` Play Core updates without handling `InstallStatus.DOWNLOADED` leaves the APK downloaded but never installed; prompt the user to restart and call `appUpdateManager.completeUpdate()`.
- **PiP `IllegalStateException` & `onUserLeaveHint` trap**: Calling `enterPictureInPictureMode()` without checking `FEATURE_PICTURE_IN_PICTURE` crashes on Android Go/TV/OEM builds, and triggering PiP unconditionally in `onUserLeaveHint()` fires during permission dialogs.
- **Compose `NavController` rapid double-tap crash**: Rapidly double-tapping a navigation button fires `navigate()` from the new destination and throws `IllegalArgumentException`; throttle clicks or verify `navController.currentDestination?.route` before navigating.
- **Audio focus `TRANSIENT_CAN_DUCK` total mute**: Treating `AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK` like `AUDIOFOCUS_LOSS` pauses playback during brief alerts; lower player volume (e.g., `0.2f`) on ducking and `pause()` only on full/transient loss.
- **Missing or updating System WebView crash**: Instantiating `WebView` or `CookieManager.getInstance()` when Android System WebView is disabled, missing, or mid-update throws `MissingWebViewPackageException`; guard with `runCatching` and degrade gracefully.
- **Zip Slip boundary in mobile archive updaters**: `newFile.canonicalPath.startsWith(targetDir.canonicalPath)` without a trailing `File.separator` allows path traversal; enforce `targetDir.canonicalPath + File.separator` prefix validation on extracted entries.
- Registering ActivityResultLauncher inside conditional logic or after initialization causes IllegalStateException. Fix: Always register launchers as member variables or during onCreate/onAttach before STARTED state.
- **[Android 12+ ghost microphone indicator lock]**: - **Android 12+ ghost microphone indicator lock**: Failing to call `AudioRecord`/`MediaRecorder.release()` in `onPause()` keeps the green microphone privacy indicator active and blocks other apps; bind hardware recording strictly to `onResume()`/`onPause()` and nullify on release.
- **[Android 15 (API 35+) 16 KB Page Size Native Library Alignment]**: Apps targeting Android 15 (API 35+) with native `.so` libraries compiled for 4 KB ELF alignment fail on 16 KB page-size 64-bit devices when loaded directly from the APK (`extractNativeLibs="false"` / `useLegacyPackaging = false`) -> Recompile all native `.so` binaries with 16 KB ELF alignment and verify packaging via `jniLibs.useLegacyPackaging`.
- Targeting API level 35 automatically enforces edge-to-edge layout mode, occluding top action bars and bottom navigation controls if explicit window insets are omitted. Consume WindowInsetsCompat.Type.systemBars() or safeDrawingPadding() across layout boundaries.
- **[View Accessibility]**: Setting `IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS` on interactive layouts -> Prevents screen readers from focusing child buttons or inputs; use `IMPORTANT_FOR_ACCESSIBILITY_NO` for individual views instead.
- **[ViewCompat setAccessibilityDelegate Overwrites Existing Delegate]**: Calling `ViewCompat.setAccessibilityDelegate()` on a Material or AppCompat widget (such as `TextInputLayout` or `CheckBox`) without delegating to `super` or wrapping the existing delegate strips built-in TalkBack role/state announcements -> Extend `AccessibilityDelegateCompat`, preserve `super.onInitializeAccessibilityNodeInfo(host, info)`, and avoid replacing framework delegates on compound widgets.
- Check `AccessibilityManager.isTouchExplorationEnabled()` rather than `isEnabled()` before altering touch, gesture, or screen-reader-specific UI behavior.
- **[addAccount Intent Fallback]**: Result bundle may contain an Intent instead of account -> Check for KEY_INTENT and launch it to complete auth
- **[requestWindowFeature Timing]**: Requesting window features after content is set crashes -> Always call requestWindowFeature before setContentView
- **[ActivityNotFoundException Market Link Crash]**: Launching an Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=...")) crashes if the Google Play Store is disabled or missing (e.g., AOSP or Kindle devices) -> Wrap the intent in a try-catch for ActivityNotFoundException and fallback to an HTTPS store web URL.
- **[Adaptive Icon Monochrome Layer]**: Omitting the `<monochrome>` layer in `mipmap-anydpi-v26/ic_launcher.xml` prevents Android 13+ themed icons from adapting to wallpaper palettes; add a single-color `<monochrome>` vector layer.
- **[AGP 8.0+ `BuildConfig` missing symbol crash]**: - **AGP 8.0+ `BuildConfig` missing symbol crash**: Upgrading to AGP 8.0+ disables `BuildConfig` generation by default (`buildConfig=false`), breaking `BuildConfig.DEBUG` or `buildConfigField` references; enable `buildConfig = true` only in modules that require it.
- **[AGP 8.0 manifest `package` build failure]**: - **AGP 8.0 manifest `package` build failure**: Leaving `package="..."` in `AndroidManifest.xml` fails AGP 8+ builds; remove `package` from the manifest and declare `namespace = "..."` in `build.gradle.kts`.
- **[AGP 8.0+ non-transitive `R` class build failure]**: - **AGP 8.0+ non-transitive `R` class build failure**: Upgrading to AGP 8.0+ enables `android.nonTransitiveRClass=true` by default, breaking child modules that reference dependency resources via local `R`; qualify external resources with their originating package name (e.g., `com.core.module.R.string.*`).
- **[AGP generateLocaleConfig Per-App Languages]**: Hand-maintaining `android:localeConfig` with locales lacking `values-xx/strings.xml` exposes broken languages in App Languages settings; use AGP `androidResources { generateLocaleConfig = true }`.
- **[AGP META-INF ServiceLoader Exclusion]**: Adding `excludes += "META-INF/*"` in `packaging.resources` strips `META-INF/services/**`, breaking `ServiceLoader` discovery (Coroutines `MainDispatcherFactory`, Room, Ktor); exclude only specific license/notice files.
- **[AGP 8+ Non-Transitive R Classes Resource Resolution]**: With `android.nonTransitiveRClass=true` (default in AGP 8.0+), each module's `R` class only contains its own resources, so referencing a dependency module's resource via the local `R` class fails to compile -> Import the owning module's `R` class (e.g., `import com.example.lib.R as LibR`) or use fully qualified `R` references.
- **[AGSL RuntimeShader Per-Frame Allocation]**: Allocating `RuntimeShader` or `ShaderBrush` inside Compose `drawWithContent`/`Canvas` triggers per-frame shader recompilation jank and crashes below API 33; `remember` the `RuntimeShader`, update only uniforms, and gate on `TIRAMISU`.
- **[start Thread]**: Starting AVD on background thread crashes -> Dispatch AnimatedVectorDrawable.start() to UI thread
- **[FlingAnimation Friction]**: Friction <= 0 crashes -> Ensure friction parameter is > 0 before starting fling
- **[SpringAnimation Stiffness]**: Stiffness <= 0 crashes -> Ensure stiffness is strictly positive before starting animation
- **[ValueAnimator Leak]**: Infinite repeat ValueAnimator retains context -> Call animator.cancel() in Activity onDestroy
- **[setOneShot Default]**: Default is false (loops forever) -> Call setOneShot(true) for animations that should play only once
- **[AppOpsManager checkOp]**: Deprecated for unsafeOpNoThrow -> Migrate to unsafeCheckOpNoThrow() to query app ops without throwing
- **[App Bundle `language { enableSplit = false }` Localization Break]**: Disabling `language` splits in `bundle` with Play Feature Delivery can strip non-system locales and break `AppCompatDelegate.setApplicationLocales()` in-app switching -> Keep `enableSplit = true` or dynamically install missing language splits via Play Core.
- **[App Bundle `resources.arsc` string table explosion]**: - **App Bundle `resources.arsc` string table explosion**: Merging 3rd-party SDKs bundles dozens of unused locale translations into the base APK; declare `resourceConfigurations += listOf("en", ...)` in `defaultConfig` to strip unused locales.
- **[Deep Links]**: Activities handling App Links without singleTop -> Successive intent clicks spawn duplicate activity stacks; configure ndroid:launchMode="singleTop" in the manifest.
- **[UsageStatsManager query]**: Small intervals return empty aggregated results -> Use INTERVAL_DAILY or larger for reliable historical queries
- **[setExpanded Animation]**: Programmatic expand without animation snaps -> Pass 'animate=true' for smooth programmatic expansion
- **[Per-App Language Persistence Failure on API <= 32 Without AppLocalesMetadataHolderService]**: Calling `AppCompatDelegate.setApplicationLocales()` on Android 12 (API 32) and lower without declaring `AppLocalesMetadataHolderService` (`autoStoreLocales=true`) in `AndroidManifest.xml` fails to persist the selected locale across app restarts, while enabling `autoStoreLocales=true` triggers a main-thread `StrictMode` disk-read warning -> Declare `AppLocalesMetadataHolderService` with `autoStoreLocales=true` for automatic backward-compatible storage on API <= 32, or manage locale persistence asynchronously if `StrictMode` disk-read violations are disallowed.
- **[AppWidgetManager requestPinAppWidget Without Support Check]**: Calling `AppWidgetManager.requestPinAppWidget()` on API 26+ without first checking `isRequestPinAppWidgetSupported()` silently returns `false` on unsupported launchers, leaving users without feedback -> Check `AppWidgetManager.isRequestPinAppWidgetSupported()` before offering pin-widget actions, and provide a `PendingIntent` callback only when supported.
- **[updateAppWidget Size]**: Passing huge RemoteViews throws Binder exception -> Scale down bitmaps and limit list items before updating widgets
- **[setNotifyOnChange Batching]**: Adding multiple items triggers multiple layouts -> Set to false, add all, then notifyDataSetChanged()
- **[AssetManager.open Missing Close and Main-Thread Read]**: Calling `context.assets.open(fileName)` on the main thread for large JSON/config assets blocks UI rendering, and omitting `.use {}` / `close()` leaks the `AssetInputStream` -> Read assets on a background I/O dispatcher and always wrap `assets.open()` in `.use { ... }`.
- **[AsyncListDiffer In-Place List Mutation Skips Diff]**: Mutating a `MutableList` in-place and passing the same list reference to `AsyncListDiffer.submitList()` (or `ListAdapter.submitList()`) causes the reference-equality check (`newList == mList`) to short-circuit and skip diffing -> Always pass a new immutable list copy (`list.toList()`) to `submitList()`, and never mutate the backing list after submission.
- **[AudioRecord Buffer]**: Initializing with buffer smaller than minBufferSize fails -> Use AudioRecord.getMinBufferSize() to define minimum size
- **[AudioFocusRequest Instance Identity Requirement on abandonAudioFocusRequest]**: Passing a newly constructed `AudioFocusRequest` to `AudioManager.abandonAudioFocusRequest()` instead of the exact instance passed to `requestAudioFocus()`, or starting playback without checking `AUDIOFOCUS_REQUEST_GRANTED`, leaks audio focus or plays over active calls/media -> Retain the `AudioFocusRequest` instance and pass that same instance to `abandonAudioFocusRequest()`, or delegate audio focus to Media3/ExoPlayer via `setAudioAttributes(..., handleAudioFocus = true)`.
- **[abandonAudioFocus Deprecation]**: API 26+ ignores legacy audio focus abandon -> Use abandonAudioFocusRequest on API 26+

