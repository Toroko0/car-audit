---
id: technology/software/mobile/native-and-cross-platform
pillar: technology
subdomain: software
tags: [ios, android, react-native, flutter, permissions]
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

## Personas
- **Permission-Denying Privacy User**: Taps "Don't Allow" on every popup and revokes location in OS Settings mid-session.
- **2 GB Budget Android Under Memory Pressure**: Switches out to WhatsApp for 2FA code while Android kills the app process in the background.
- **Cold-Start Deep-Linker**: Opens an email link while logged out and app force-closed.
- **App Store Reviewer**: Tests account deletion flow, external payment links, and IPv6-only network compatibility.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
