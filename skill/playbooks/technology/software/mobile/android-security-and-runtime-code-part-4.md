---
id: technology/software/mobile/android-security-and-runtime-code-part-4
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-4", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Security And Runtime Code (Part 4)

*Covers: Additional edge cases overflowed from `android-security-and-runtime-code.md`.*

## Map
- Identify modules, entry points, and configuration relevant to android security and runtime code (part 4).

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
- **[WebView `HttpAuthHandler` Global Credential Cache]**: Calling `handler.proceed(user, pass)` in `onReceivedHttpAuthRequest()` caches credentials globally in Chromium even after app logout -> Call `WebViewDatabase.getInstance(context).clearHttpAuthUsernamePassword()` on logout.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[WebView interceptor strict MIME mismatch]**: - **WebView interceptor strict MIME mismatch**: Returning `WebResourceResponse("text/plain", ...)` for `.js`/`.css` files in `shouldInterceptRequest()` causes Chromium to block ES6 modules with `ERR_ABORTED`; resolve MIME types dynamically via `MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext)`.
- Keep `webSettings.javaScriptCanOpenWindowsAutomatically = false` on `WebView` unless unprompted `window.open()` popups are explicitly required.
- Use `webView.loadDataWithBaseURL()` instead of `webView.loadData()` when loading inline HTML strings that may contain `#`, `%`, or relative resources.
- **[WebView `MediaPlaybackRequiresUserGesture` Autoplay Spam]**: Setting `webSettings.mediaPlaybackRequiresUserGesture = false` on untrusted web content lets third-party pages and ads autoplay loud audio/video without user interaction -> Keep `mediaPlaybackRequiresUserGesture = true`.
- **[WebView Mixed Content Active Script Injection]**: Setting `MIXED_CONTENT_ALWAYS_ALLOW` lets MitM attackers inject HTTP scripts into HTTPS pages -> Enforce `WebSettings.MIXED_CONTENT_NEVER_ALLOW`.
- **[WebView Mixed Content Policy Bypass]**: Setting WebSettings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW) prevents HTTP subresources on HTTPS pages from loading. However, if a custom WebViewClient.shouldInterceptRequest() manually fetches resources and returns WebResourceResponse without enforcing HTTPS, the OS-level mixed content protection is bypassed -> Enforce HTTPS checks within shouldInterceptRequest before making manual network calls, regardless of WebSettings.
- **[WebView off-screen rendering CPU drain]**: - **WebView off-screen rendering CPU drain**: Leaving an active `WebView` at `View.GONE` or detached keeps 60fps rendering and JS loops running invisibly; call `webView.onPause()` when hidden/detached and `webView.onResume()` when visible.
- **[WebView `onPermissionRequest` Blind Auto-Grant]**: Calling `request.grant(request.resources)` unconditionally in `WebChromeClient.onPermissionRequest()` lets third-party iframes/ads hijack camera, mic, or geolocation -> Validate `request.origin` against an allowlist and require explicit native user consent.
- Override `WebViewClient.onReceivedHttpAuthRequest()` to prompt or supply credentials via `handler.proceed(user, pass)` when hosting pages that use HTTP Basic or Digest authentication.
- **[WebView Renderer Process Crash Terminating Host App Without onRenderProcessGone]**: Failing to override `WebViewClient.onRenderProcessGone()` (API 26+) causes any WebView renderer crash or system OOM kill to terminate the entire host app, while reusing the crashed `WebView` instance afterward fails -> Override `onRenderProcessGone()`, remove and call `view.destroy()` on the dead `WebView`, recreate a fresh `WebView` (or defer until `onResume` if backgrounded), and return `true`.
- Never call `callback.proceed(true)` inside `WebViewClient.onSafeBrowsingHit()`; use `callback.backToSafety(true)` or `callback.showInterstitial(true)` to preserve Safe Browsing protection.
- **[WebView `postMessage` Wildcard Target Origin Theft]**: Sending tokens via `WebMessagePort.postMessage` with `"*"` targetOrigin lets redirected/compromised pages intercept sensitive payloads -> Specify an exact HTTPS `Uri.parse("https://trusted.example.com")` targetOrigin.
- **[WebView postWebMessage Target Origin Wildcard Vulnerability]**: Passing a wildcard * target origin to WebViewCompat.postWebMessage() when posting sensitive authorization tokens to embedded WebViews -> Explicitly specify exact target origin URI objects (Uri.parse(trustedOriginUriString)) to prevent token leakage to malicious third-party frames.
- **[WebView Remote Geolocation Missing Native Grant]**: Enabling `setGeolocationEnabled(true)` without requesting `ACCESS_FINE_LOCATION` natively causes `navigator.geolocation` to hang/timeout -> Request `ACCESS_FINE_LOCATION` via `RequestPermission` before invoking `callback.invoke(...)`.
- **[WebView Safe Browsing Initialization Delay]**: Loading URLs immediately in WebView before WebViewFactory Safe Browsing initialization completes causes uninitialized threat blocking. -> Call WebViewCompat.startSafeBrowsing during Application onCreate or verify initialization callback.
- **[WebView saveWebArchive Path Traversal]**: Passing unsanitized page titles or user input as `basename` to `webView.saveWebArchive()` enables path traversal; generate a UUID `.mht` filename resolved strictly inside `context.filesDir`.
- **[WebView `ServiceWorker` Network Interception Bypass]**: Implementing `WebViewClient.shouldInterceptRequest()` without `ServiceWorkerController.setServiceWorkerClient(...)` misses PWA/Service Worker traffic -> Configure `ServiceWorkerController` to intercept and authenticate Service Worker requests.
- **[WebView `setAllowContentAccess` Internal Provider Hijack]**: Leaving `setAllowContentAccess(true)` (default) on untrusted `WebView`s lets web scripts probe `content://` providers -> Explicitly set `webSettings.setAllowContentAccess(false)` unless `content://` rendering is strictly required.
- **[WebView `setAllowUniversalAccessFromFileURLs` Data Theft]**: Enabling `setAllowUniversalAccessFromFileURLs(true)` lets `file://` JavaScript bypass Same-Origin Policy on older Android versions and exfiltrate private sandbox files -> Keep universal file access disabled and serve local assets via `WebViewAssetLoader`.
- **[WebView `setDatabaseEnabled` / `setPluginState` deprecation void]**: - **WebView `setDatabaseEnabled` / `setPluginState` deprecation void**: Relying on `setDatabaseEnabled(true)` (WebSQL) or `setPluginState(ON)` silently fails in modern Chromium WebViews; use `setDomStorageEnabled(true)` (LocalStorage/IndexedDB) and HTML5 `<video>`.
- Use `shouldInterceptRequest()` or `WebSettings.setBlockNetworkLoads(true)` instead of `webView.setNetworkAvailable(false)` when enforcing offline network isolation in `WebView`.
- **[WebView `setSavePassword` Plaintext Leak]**: Calling deprecated `webSettings.setSavePassword(true)` stores credentials in an unencrypted SQLite DB on older APIs -> Never enable `setSavePassword(true)`; rely on Android Autofill instead.
- **[WebView `setSupportZoom` Layout Scale Break]**: - **WebView `setSupportZoom` Layout Scale Break**: Calling `webSettings.setSupportZoom(false)` causes WebView to ignore `<meta name="viewport">` and render mobile pages at desktop width (980px) -> Keep `setSupportZoom(true)` and disable pinch UI via `builtInZoomControls = false` instead.
- Never call methods on the `WebView` instance inside `WebViewClient.shouldInterceptRequest(WebView, WebResourceRequest)`; read only from the `WebResourceRequest` parameter or thread-safe state.
- **[WebView `shouldInterceptRequest` CORS Strip Vulnerability]**: Returning a custom `WebResourceResponse` from `shouldInterceptRequest()` without `Access-Control-Allow-Origin` breaks `fetch()` calls, while setting `*` on authenticated responses leaks data -> Set `Access-Control-Allow-Origin` explicitly to the trusted origin.
- **[shouldOverrideUrlLoading]**: Returning false on redirects breaks OAuth flows -> Return true if URL is handled externally by Intent
- **[WebView WebAuthn / Passkey Silent Failure]**: Loading WebAuthn/Passkey flows inside `WebView` without Digital Asset Links (`assetlinks.json`) and `WebSettingsCompat.setSupportWebAuthn(settings, true)` causes `navigator.credentials.get()` to silently fail -> Configure `assetlinks.json` and enable `setSupportWebAuthn`.
- **[WebView `WebStorage` Logout Data Ghosting]**: Clearing only `CookieManager` on logout leaves PII and auth state in `WebStorage` (LocalStorage/IndexedDB) -> Call `WebStorage.getInstance().deleteAllData()` and `webView.clearCache(true)` alongside `removeAllCookies()` on logout.
- **[WebViewAssetLoader Domain Spoofing Leak]**: Configuring `WebViewAssetLoader` with your live production domain merges local assets into the production origin, exposing `document.cookie` and `localStorage` to local scripts -> Use `appassets.androidplatform.net` or a dedicated non-resolvable subdomain.
- **[WifiP2pManager Channel Leak and Nearby Permission Gate]**: Calling `WifiP2pManager.initialize()` without closing the returned `WifiP2pManager.Channel` on teardown (API 27+) leaks native binder resources, and calling `discoverPeers()` without `NEARBY_WIFI_DEVICES` (API 33+) or `ACCESS_FINE_LOCATION` (API 29-32) fails with `ERROR` -> Call `channel.close()` in `onDestroy()` on API 27+ and request `NEARBY_WIFI_DEVICES` (with `neverForLocation` if applicable) on API 33+ or `ACCESS_FINE_LOCATION` on older versions.
- **[FLAG_SECURE Leak]**: Custom ROMs or Multi-Window bypass FLAG_SECURE screenshots -> Implement DRM or MediaProjection restriction checks
- Passing an Activity Context to a long-lived singleton (like a database client or repository) causes a memory leak of the Activity. Fix: Always use context.applicationContext when providing context to application-scoped dependencies.
- Transmitting large sensor data packets over Bluetooth Low Energy (BLE) without negotiating an expanded Attribue Protocol (ATT) MTU size truncates payloads to the default 23 bytes. Fix: Request a higher MTU size (
- Creating a strong reference to the parent host context inside a BottomSheetDialogFragment outlives the dialog dismissal.
- Uncaught exceptions inside a coroutine launched via scope.launch without a CoroutineExceptionHandler will crash the application. Fix: Provide a CoroutineExceptionHandler to the context or handle exceptions appropriately.
- Reading raw electrocardiogram (ECG) lead signals without filtering out low-frequency respiration movement causes baseline wander that obscures critical QRS complex peaks. Fix: Apply a digital high-pass filter (e.g., 0.5Hz cutoff) to raw ECG sensor data to remove respiration baseline wander.
- Calling clear() on EncryptedSharedPreferences on some Android API levels can corrupt the underlying Keystore keys, breaking future access. Fix: Iteratively remove individual keys instead of calling clear().
- Exposing the root directory <root-path path="/" /> in FileProvider XML configuration allows external apps to access private app data via directory traversal. Fix: Restrict <paths> to specific necessary subdirectories like <files-path> or <cache-path>.
- Calling Fragment.setArguments() after the fragment is attached to the FragmentManager throws an IllegalStateException. Fix: Pass arguments during instantiation via the
- Holding a strong reference to a ViewBinding in a Fragment after onDestroyView leaks the entire view hierarchy. Fix: Nullify the binding reference in onDestroyView or use a lifecycle-aware property delegate.
- Broadcasting sensitive data using implicit Intents without restricting the target package name allows malicious third-party apps to register matching Intent filters and intercept data. Fix: Use explicit Intents specifying the target component class or restrict implicit Intents using setPackage().
- Requesting POST_NOTIFICATIONS permission on API 33+ without checking rationale can result in permanent silent denials. Fix: Check shouldShowRequestPermissionRationale and provide in-context education before requesting the permission again.
- Querying external apps via PackageManager.getPackageInfo or intents on API 30+ returns null without manifest declarations. Fix: Add a <queries> element in AndroidManifest.xml specifying the target package names or intent signatures.
- Processing optical photoplethysmography (PPG) heart rate sensor signals during exercise without 3-axis accelerometer motion cancellation causes severe pulse reading errors. Fix: Pass raw optical PPG sensor data and simultaneous accelerometer streams through an adaptive LMS noise cancellation filter.
- Reusing PKCE code verifiers across multiple authorization requests in embedded WebViews violates RFC 7636 -> Generate a cryptographically random verifier per auth flow.
- Collecting StateFlow immediately processes its initial/latest value, which can trigger duplicate side-effects (e.g., navigation) on recomposition. Fix: Use SharedFlow without a replay cache or consume events via a wrapper for one-off side effects.
- Omitting Network Security Config SSL certificate pinning allows attackers using user-installed root CA certificates to execute Man-In-The-Middle (MITM) attacks. Fix: Declare explicit <pin-set> hashes for target API domains inside
- ViewModel fields not backed by SavedStateHandle are lost across process death, causing crashes on resume. Fix: Persist required state variables in SavedStateHandle instead of standard mutable properties.
- Adding a @JavascriptInterface to a WebView without enabling Safe Browsing or restricting origins allows malicious scripts to execute native Java code. Fix: Only add Javascript interfaces to trusted first-party content and enable setSafeBrowsingEnabled(true).

