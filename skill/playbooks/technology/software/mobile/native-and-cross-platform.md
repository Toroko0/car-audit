---
id: technology/software/mobile/native-and-cross-platform
pillar: technology
subdomain: software
tags: [ios, android, react-native, flutter, permissions]
file_types: ["*.kt", "*.java", "*.swift", "*.m", "*.mm", "*.dart", "*.tsx", "*.ts", "AndroidManifest.xml", "Info.plist"]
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

- **Biometric enrollment change**: User adds a new fingerprint/FaceID; Keychain/Keystore invalidates cryptographic key (`KeyPermanentlyInvalidatedException`)—handle by falling back to password login cleanly.
- **iOS Universal Link first-hop redirect break**: Redirecting a deep link through a marketing tracker domain breaks OS link interception and opens Safari instead of the app.
- **Android 13+/14+ granular media & foreground service types**: Missing `POST_NOTIFICATIONS` or declared `foregroundServiceType` throws `SecurityException` on newer API levels.
- **Dynamic font scaling (`200%` accessibility text)**: Fixed-height buttons/cards truncate labels or hide submit CTAs on large-text OS settings.
- **Keychain persistence across iOS reinstall**: iOS Keychain survives app uninstall; fresh install may read stale auth tokens from prior install unless cleared on first-run flag.
- **Async API 33+ Callback Timeouts (Geocoder / Location)**: Wrapping callback-based framework APIs (API 33+ `Geocoder.GeocodeListener`) in `suspendCancellableCoroutine` with `withTimeoutOrNull` leaks continuation references on timeout. Always unregister callbacks or use atomic resume flags upon cancellation.

## Personas

- **Permission-Denying Privacy User**: Taps "Don't Allow" on every popup and revokes location in OS Settings mid-session.
- **2 GB Budget Android Under Memory Pressure**: Switches out to WhatsApp for 2FA code while Android kills the app process in the background.
- **Cold-Start Deep-Linker**: Opens an email link while logged out and app force-closed.
- **App Store Reviewer**: Tests account deletion flow, external payment links, and IPv6-only network compatibility.

## Line-Level & Implementation Checks
- **Coroutine cancellation & callback unregistration**: Verify `suspendCancellableCoroutine` wrappers register `cont.invokeOnCancellation { ... }` to unregister listeners, and `catch (e: CancellationException)` always rethrows `e` (never swallows it).
- **Secure storage & clipboard hygiene**: Check auth tokens use `EncryptedSharedPreferences` / Keychain (never `AsyncStorage`/`SharedPreferences`), and sensitive copies set `ClipDescription.EXTRA_IS_SENSITIVE` on Android 13+.
- **Compose/React state & effect keys**: Verify Jetpack Compose `remember(key)` / `LaunchedEffect(key)` and React `useEffect` pass stable, complete keys to prevent stale closures or infinite recomposition.
- **ContentResolver & MediaStore stream bounds**: Confirm `openInputStream(uri)` streams in bounded chunks via `.use {}` (never `readBytes()` on unbounded URIs) and `openOutputStream(uri, "wt")` truncates SAF overwrites cleanly.

## Verification Commands
- `./gradlew testDebugUnitTest lintDebug` — runs Android unit tests, coroutine/lifecycle lint, and manifest checks.
- `xcodebuild test -scheme App -destination 'platform=iOS Simulator,name=iPhone 15'` (or `flutter test` / `npm test`) — runs iOS/cross-platform unit tests.

## Learned Edge Cases

*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Biometric prompt vs. `ON_STOP` lifecycle race condition**: System biometric unlock dialogs or external file pickers firing `ON_STOP`/`ON_PAUSE` can desynchronize backgrounding and auth flags, causing redundant unlock prompts or skipped memory sanitization upon app resume.
- **ContentResolver URI stream memory multiplication**: Reading large shared file URIs via `ContentResolver.openInputStream` into intermediate byte buffers before UTF-8 decoding doubles heap allocation and triggers OOM on low-RAM budget devices.
- **Sensitive Clipboard & Lifecycle Auto-Lock**: Set `ClipDescription.EXTRA_IS_SENSITIVE` on Android 13+ clipboards to prevent system UI previews; purge in-memory keys on `ON_STOP` when `isDeviceSecure` is false, excluding configuration changes (`isChangingConfigurations`).
- **Zip Slip boundary in mobile archive updaters**: `newFile.canonicalPath.startsWith(targetDir.canonicalPath)` without a trailing `File.separator` allows path traversal; enforce `targetDir.canonicalPath + File.separator` prefix validation on extracted entries.
- **MediaStore pending flag & write transactionality**: Writing media to Android `MediaStore` without setting `IS_PENDING = 1` during stream copy and deleting orphan URIs on error leaks corrupted 0-byte files into the user gallery.
- **DocumentProvider overwrite truncation (`"wt"`)**: Calling `ContentResolver.openOutputStream(uri)` without `"wt"` mode when overwriting an existing SAF document can leave trailing bytes from the prior file; pass `"wt"` and enforce size bounds on both read and write paths.
- **16KB page size native ELF alignment crash**: Bundling `.so` libraries built with older NDKs on Android 15 16KB page-size devices causes fatal `UnsatisfiedLinkError` on launch; recompile native dependencies with NDK 27+ or `-Wl,-z,max-page-size=16384`.
- **Android 15 mandatory edge-to-edge obscuration**: Targeting `targetSdk = 35` forces edge-to-edge rendering system-wide, drawing bottom bars, FABs, or inputs behind system gesture bars/IME unless `WindowInsetsCompat` or `Modifier.windowInsetsPadding()` is explicitly applied.
- **Jetpack Compose stale callback in async effects**: Passing a lambda directly into `LaunchedEffect` captures the launch-time closure and executes against stale UI state on completion; wrap volatile callbacks with `rememberUpdatedState(callback)`.
