---
id: technology/software/mobile/ios-uikit-swiftui
pillar: technology
subdomain: software
tags: [ios, swift, swiftui, uikit, xcode]
file_types: ["*.swift", "*.m", "*.mm", "Info.plist", "Podfile", "*.xcodeproj", "*.xcworkspace"]
---

# Domain Playbook: iOS, UIKit & SwiftUI

*Covers: Swift concurrency, SwiftUI state/identity, UIKit lifecycle, Keychain/ATS security, CoreData, APNs, and App Store privacy manifests.*

## Map

- **Concurrency & actors**: `@MainActor` UI isolation, structured `Task` cancellation, Sendable boundaries, and avoiding retain cycles (`[weak self]`).
- **State & view identity**: `@State`/`@StateObject` vs `@ObservedObject`/`@Bindable`, `ForEach` stable IDs, and NavigationStack path restoration.
- **Storage & security**: Keychain accessibility (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`), App Transport Security (ATS), Data Protection classes, and `PrivacyInfo.xcprivacy`.
- **Lifecycle & background**: `scenePhase`, `UIApplicationDelegate`/`UISceneDelegate`, `BGTaskScheduler` expiration handlers, and push/APNs token rotation.
- **Release & entitlements**: Provisioning profiles, signing, `Info.plist` usage descriptions, and App Store review rules (account deletion, IAP).

## Simulate

1. **Task Cancellation & View Teardown**: Pop a SwiftUI view or dismiss a `UIViewController` mid-network call; verify `Task` cancels cleanly and does not publish stale state or leak `self`.
2. **Cold Launch & Keychain Lock**: Launch from background pre-warming while device is locked; verify Keychain reads handle `errSecInteractionNotAllowed` without crashing or wiping tokens.
3. **Dynamic Type & Safe Area**: Switch to AX5 Dynamic Type, landscape, and dark mode; verify text wraps cleanly, buttons stay reachable above home indicator, and sheets respect keyboard height.
4. **Background Expiration**: Trigger `BGTaskScheduler` expiration handler mid-sync; verify SQLite/CoreData flushes cleanly and calls `setTaskCompleted(success: false)`.

## Typical Failures

| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| `@ObservedObject` Ownership | Creating `ViewModel()` inside `body` with `@ObservedObject` | Recreated on every parent redraw; lost state & duplicate calls |
| Strong `self` in Escaping Closure | `Timer`, `NotificationCenter`, or `Task` capturing `self` | Memory leak and zombie UI updates after dismissal |
| Force-Unwrap on External Data | `!` on JSON/URL/dictionary/dequeue values | Instant `SIGTRAP` crash in production |
| Secrets in `UserDefaults` | Storing auth tokens in `UserDefaults.standard` | Exposed in unencrypted backups and device diagnostics |
| Missing `PrivacyInfo.xcprivacy` | Using Required Reason APIs without declaration | App Store Connect rejection on upload |
| ATS Blanket Disable | `NSAllowsArbitraryLoads = true` in `Info.plist` | MitM exposure and App Store security review flag |

## Edge Cases

- **Main-thread mutations**: UIKit/AppKit calls from background queues trigger Main Thread Checker warnings, visual corruption, or crashes.
- **APNs environment mismatch**: Debug (sandbox) tokens fail against production APNs endpoints; store token + environment together.
- **CoreData lightweight migration failure**: Deleting/renaming attributes without a versioned mapping model crashes on upgrade launch.
- **WKWebView JS bridge exposure**: `WKScriptMessageHandler` retaining its controller creates leaks and accepts unvalidated origins.

## Personas

- **iOS User (Locked/Low-Power/AX5)**: Expects zero crashes after backgrounding, crisp VoiceOver/Dynamic Type, and safe keyboard handling.
- **App Review / Security Auditor**: Checks ATS, Keychain accessibility, `Info.plist` rationale strings, privacy manifest, and account deletion flow.

## Line-Level & Implementation Checks

- Confirm `@StateObject` (or `@State` with `@Observable`) owns created view models, never `@ObservedObject`.
- Check every `Task {}` tied to a view uses `.task {}` or cancels in `deinit`/`onDisappear`.
- Verify `UserDefaults` holds no tokens, PII, or secrets; confirm Keychain uses explicit accessibility attributes.
- Ensure `NSAllowsArbitraryLoads` is absent or strictly scoped via `NSExceptionDomains`.
- Check `Info.plist` includes concrete `NS*UsageDescription` strings for every accessed camera, mic, location, or photo API.

## Verification Commands

```bash
xcodebuild -quiet test -scheme App -destination 'platform=iOS Simulator,name=iPhone 16'
swiftlint lint --strict
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Mutating UIKit or SwiftUI state variables on a background DispatchDispatchQueue triggers unpredictable visual corruption or main thread assertions. Fix: Dispatch all UI updating logic explicitly onto the main queue using DispatchQueue.main.async or annotate async functions with @MainActor.
- Accessing or mutating an NSManagedObject across threads without using its associated NSManagedObjectContext block causes data corruption and fatal concurrency crashes. Fix: Execute all CoreData reads and writes strictly inside context.perform or context.performAndWait blocks.
