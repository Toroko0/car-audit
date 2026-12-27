---
id: technology/software/mobile/native-and-cross-platform
pillar: technology
subdomain: software
tags: [react-native, flutter, kmp, cross-platform, deep-links]
file_types: ["*.dart", "pubspec.yaml", "metro.config.*", "react-native.config.*", "app.json", "capacitor.config.*"]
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
|Anti-Pattern|Symptom / Trigger|Failure Mode|
|:---|:---|:---|
|Assuming in-memory singletons survive backgrounding|OS reclaims RAM while user checks SMS/2FA|App crashes with null user/session on resume|
|Requesting all OS permissions on first launch|User sees 4 system popups before seeing value|High denial rate; iOS blocks re-prompting permanently|
|Storing tokens in `AsyncStorage`/`SharedPreferences`|Rooted device or backup extraction|Plaintext credentials leaked; fails mobile security audit|
|Unbounded bridge calls in scroll/animation loop|React Native JS->Native JSON marshaling at 60Hz|Dropped frames (`< 20 fps`), sluggish gestures, ANR/watchdog kills|
|Missing in-app account deletion & IAP compliance|App Store / Play Store submission|Guaranteed store rejection (`Guideline 5.1.1(v)` / `3.1.1`)|
|Shipping breaking native change via JS OTA update|CodePush/EAS Update targets old native binary|Immediate startup crash for users who haven't updated via store|
|Hardcoded safe-area / fixed-pixel layouts|Notches, Dynamic Island, foldables, font scaling|Clipped buttons, overlapping status bars, unreadable text|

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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Native Hardware Codec Resource Leaks**: Sequential `.release()` calls on Android `MediaExtractor`/`MediaMuxer` inside a `finally` block leak file descriptors if the first call throws -> Wrap each native `.release()` call in an independent `runCatching {}` block.
- **Intent `selector` Bypass Filter**: Validating only `intent.action` and `intent.data` misses malicious payloads hidden in `intent.selector` -> Reject or sanitize `intent.selector` identically to the root `Intent` before processing.
- **16KB page size native ELF alignment crash**: Bundling `.so` libraries built with older NDKs on Android 15 16KB page-size devices causes fatal `UnsatisfiedLinkError` on launch; recompile with NDK 27+ or `-Wl,-z,max-page-size=16384`.
- **create Fallback**: VectorDrawable crashes on pre-API 21 -> Use VectorDrawableCompat.create() for backward compatibility
