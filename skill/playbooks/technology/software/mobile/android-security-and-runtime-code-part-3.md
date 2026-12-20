---
id: technology/software/mobile/android-security-and-runtime-code-part-3
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-3", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Security And Runtime Code (Part 3)

*Covers: Additional edge cases overflowed from `android-security-and-runtime-code.md`.*

## Map
- Identify modules, entry points, and configuration relevant to android security and runtime code (part 3).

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
- **[Room `@RawQuery` String Concatenation SQL Injection]**: Building `@RawQuery` SQL with string interpolation (`"WHERE name = '$input'"`) bypasses Room parameter binding -> Use `SimpleSQLiteQuery("... WHERE name = ?", arrayOf(input))` with positional bind args.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Call `contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)` immediately after receiving a `content://` URI from `Intent.ACTION_OPEN_DOCUMENT` if the URI will be stored for later use.
- **[SafetyNet Attestation Shutdown Failure]**: Calling deprecated `SafetyNet.getClient().attest()` permanently fails now that SafetyNet is shut down -> Migrate to `StandardIntegrityManager` / `IntegrityManager` (Play Integrity API) with server-side verification.
- **[`SecureRandom.getInstanceStrong()` Entropy Blocking ANR]**: Calling `SecureRandom.getInstanceStrong()` on the main thread can block on `/dev/random` when hardware entropy is depleted -> Use standard `SecureRandom()` (`/dev/urandom`), which is non-blocking and cryptographically secure.
- **[NetworkSecurityConfig Pin Expiration Hard Failure]**: Hardcoding certificate pin set expiration dates in network security configuration XML without dynamic fallback endpoints -> Specify an explicit fallback pin hash set or maintain dynamic OTA update mechanisms to prevent hard SSL handshake failures upon pin expiration.
- **[SecureRandom Predictability Legacy]**: Using `SecureRandom` on outdated APIs without `/dev/urandom` seeding could yield predictable entropy -> Avoid legacy `Crypto` provider and use standard `java.security.SecureRandom` without explicitly setting the provider on modern Android.
- **[sendOrderedBroadcast Receiver Permission]**: Sending sensitive data via `sendOrderedBroadcast()` without `receiverPermission` lets malicious receivers intercept, abort, or alter the result; pass a signature-level `receiverPermission` or use in-process `SharedFlow`.
- Declare `android.permission.HIGH_SAMPLING_RATE_SENSORS` in `AndroidManifest.xml` when registering a `SensorEventListener` with `SENSOR_DELAY_FASTEST` (or a sampling period under 5ms / over 200Hz) on API 31+.
- Removing ndroid:sharedUserId drops access to suite-shared data (SharedPreferences/databases). Fix: Set ndroid:sharedUserMaxSdkVersion="32" instead of immediately deleting the attribute.
- **[ShareSheet Internal Extra Leakage]**: Reusing an internal routing `Intent` in `Intent.createChooser()` exposes internal extras (user IDs, tokens, flags) to arbitrary 3rd-party apps -> Construct a fresh `Intent(Intent.ACTION_SEND)` containing only `EXTRA_TEXT`/`EXTRA_STREAM`.
- **[Signature verify Exception]**: verify() throws on malformed signature data -> Catch SignatureException and treat as verification failure
- **[Single-Leaf Certificate Pinning Brick]**: Hardcoding only the current leaf certificate pin in OkHttp `CertificatePinner` locks out all users with `SSLPeerUnverifiedException` on certificate rotation -> Pin the Intermediate/Root CA and always include at least one backup pin.
- **[SmsRetrieverClient Signature Hash and 140-Byte Limit]**: Sending OTP SMS messages without the exact 11-char app signature hash or exceeding 140 bytes causes `SmsRetrieverClient` to silently drop `SMS_RETRIEVED_ACTION`; compute the keystore hash with `AppSignatureHelper` and enforce 140 bytes.
- **[SmsRetriever 5-Minute Timeout and Unexported Receiver]**: Starting `SmsRetrieverClient.startSmsRetriever()` with an unexported `BroadcastReceiver` on Android 13+ (API 33+) without `RECEIVER_EXPORTED` and `SEND_PERMISSION` (`com.google.android.gms.auth.api.phone.permission.SEND`) blocks Play Services from delivering `SMS_RETRIEVED_ACTION`, and failing to handle `CommonStatusCodes.TIMEOUT` after 5 minutes leaves OTP flows stuck -> Register the receiver with `RECEIVER_EXPORTED` and `SEND_PERMISSION`, and handle `TIMEOUT` with a manual OTP fallback.
- **[SQLite 2MB `CursorWindow` `BlobTooBigException`]**: - **SQLite 2MB `CursorWindow` `BlobTooBigException`**: Storing large Base64 images, JSON blobs, or byte arrays in Room/SQLite exceeds the 2MB `CursorWindow` limit and crashes queries; save large payloads as files on disk and store only the file path/URI in the DB.
- Enable `setStrict(true)` (API 19+) as well as `setStrictColumns(true)` and `setStrictGrammar(true)` (API 30+) on `SQLiteQueryBuilder` when building queries from untrusted `ContentProvider` inputs.
- **[StrictMode allowThreadDiskReads Without Policy Restore]**: Calling `StrictMode.allowThreadDiskReads()` to bypass a known framework disk read without restoring the previous `ThreadPolicy` via `StrictMode.setThreadPolicy(oldPolicy)` in a `finally` block permanently disables disk-read detection on that thread -> Always capture `val oldPolicy = StrictMode.allowThreadDiskReads()` and restore `StrictMode.setThreadPolicy(oldPolicy)` in `finally`.
- Gate `StrictMode` (especially `penaltyDeath()`) behind `applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0` so it is never active in release builds.
- **[StrictMode Cleartext]**: detectCleartextNetwork triggers on 3rd party SDK analytics -> Wrap SDK init in StrictMode.ThreadPolicy permit overrides if unavoidable
- **[SubscriptionManager getActiveSubscriptionInfoList Permission and Null]**: Calling `SubscriptionManager.getActiveSubscriptionInfoList()` without `READ_PHONE_STATE` throws `SecurityException`, and when no SIM is inserted or airplane mode is active it returns `null` rather than an empty list -> Request `READ_PHONE_STATE` before querying `SubscriptionManager`, and handle a `null` return with `orEmpty()`.
- **[SupportSQLiteDatabase execSQL SQL Injection]**: Interpolating user strings into `SupportSQLiteDatabase.execSQL("... " + id)` bypasses parameter binding and causes local SQLi; pass bind arguments via `execSQL("... ?", arrayOf(id))`.
- **[getDeviceId Privileged]**: API 29+ restricts IMEI to privileged apps -> Use generic device IDs (Settings.Secure.ANDROID_ID) for tracking
- Never call `TelephonyManager.getImei()` or `getDeviceId()` in third-party apps targeting API 29+; use `Settings.Secure.ANDROID_ID` or an app-scoped UUID instead.
- **[TrafficStats Untagged Sockets Under StrictMode]**: Opening raw `Socket` or `HttpURLConnection` connections without calling `TrafficStats.setThreadStatsTag(tag)` triggers `StrictMode.VmPolicy` `UntaggedSocketViolation` on Android 9+ (API 28+) and prevents per-feature network attribution -> Call `TrafficStats.setThreadStatsTag()` before socket creation (and `clearThreadStatsTag()` in `finally`) on worker threads.
- Always call `VpnService.protect(socket)` before calling `socket.connect()` on sockets that carry the VPN tunnel's own upstream traffic.
- **[WallpaperManager Synchronous I/O and Policy Gate]**: Calling `WallpaperManager.setBitmap()` or `setStream()` on the main thread performs synchronous IPC/disk I/O that triggers ANRs, and calling it without checking `isSetWallpaperAllowed()` (API 24+) or `SET_WALLPAPER` permission fails silently or throws `SecurityException` -> Verify `isSetWallpaperAllowed()` on API 24+ and dispatch `setBitmap()`/`setStream()` on a background I/O dispatcher.
- Keep `WebSettings.MIXED_CONTENT_NEVER_ALLOW` (or avoid `MIXED_CONTENT_ALWAYS_ALLOW`) on `WebView` instances that load HTTPS pages.
- **[setJavaScriptEnabled XSS]**: Enabling JS on untrusted content exposes XSS -> Sanitize input or disable JS for untrusted domains
- **[WebStorage deleteAllData Without CookieManager Flush]**: Calling `webView.clearCache(true)` on logout without also calling `WebStorage.getInstance().deleteAllData()`, `CookieManager.getInstance().removeAllCookies(null)`, and `CookieManager.getInstance().flush()` leaves `localStorage`, IndexedDB, and session cookies intact for the next user -> Clear `WebStorage`, `CookieManager`, and `WebViewDatabase` together on logout and call `flush()`.
- **[WebView addJavascriptInterface RCE Risk]**: Exposing Java objects via addJavascriptInterface on API < 17 or without @JavascriptInterface annotation allows malicious web content to execute arbitrary Java reflection. -> Target API 17+ exclusively and annotate all exposed methods with @JavascriptInterface.
- **[WebView `addWebMessageListener` Origin Blindness]**: Processing `WebMessageListener.onPostMessage` payloads without checking `sourceOrigin` allows untrusted iframes or navigated pages to invoke native actions -> Validate `sourceOrigin.host` against an explicit allowlist before acting.
- Set `webSettings.allowContentAccess = false` on `WebView` instances unless loading content-provider URIs is explicitly required.
- Keep `setAllowFileAccess(false)` and `setAllowFileAccessFromFileURLs(false)` on `WebSettings` and serve local app assets via `WebViewAssetLoader` instead of local file URIs.
- Call `CookieManager.getInstance().removeAllCookies(null)` and `flush()` in addition to `webView.clearCache(true)` during logout or session-reset flows.
- Call `webView.clearHistory()` inside `WebViewClient.onPageFinished()` rather than immediately after `loadUrl()` when resetting navigation history.
- **[WebView Client Certificate Interception]**: Auto-proceeding in `WebViewClient.onReceivedClientCertRequest()` without validating `request.getHost()` and `request.getPort()` against an allowlist can leak client TLS certificates to untrusted origins -> Prompt the user or restrict `request.proceed()` to explicitly allowlisted internal hosts and ports.
- **[WebView `Content-Disposition` Path Traversal]**: Passing raw `Content-Disposition` filenames or unsanitized `URLUtil.guessFileName()` output in `WebView` `DownloadListener` allows `../` path traversal -> Strip path separators, take only the basename, and validate `canonicalPath` stays inside the download directory.
- **[WebView `CookieManager` ephemeral process loss]**: - **WebView `CookieManager` ephemeral process loss**: Calling `CookieManager.getInstance().setCookie()` without `flush()` batches disk writes asynchronously, losing login cookies if the process is killed soon after; call `CookieManager.getInstance().flush()` immediately after setting session cookies.
- **[WebView `CookieManager.setAcceptCookie(false)` Race Condition]**: Calling `setAcceptCookie(false)` before loading an untrusted URL only blocks new cookies while leaving pre-existing session cookies readable -> Call `removeAllCookies(null)` and `flush()` before `setAcceptCookie(false)`.
- Gate `WebView.setWebContentsDebuggingEnabled(true)` behind `applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0` so it is never enabled in release builds.
- **[WebView Destroy]**: Calling destroy() while attached crashes -> Call parent.removeView(webView) before webView.destroy()
- **[WebView DOM Storage Disabled by Default]**: Modern Single Page Applications (SPAs) fail to load in `WebView` rendering a blank white screen because DOM Storage (localStorage) is disabled by default -> Explicitly call `WebSettings.setDomStorageEnabled(true)` for web apps requiring client-side storage.
- **[WebView DOM Storage Disk Exhaustion]**: Enabling `domStorageEnabled = true` for arbitrary browsing accumulates per-origin SQLite/LocalStorage files up to gigabytes; enforce quota limits or periodically prune with `WebStorage.getInstance().deleteAllData()`.
- Forward `CookieManager.getInstance().getCookie(url)` and `userAgent` in `DownloadManager.Request` headers when handing off downloads from `WebView.setDownloadListener()`.
- Wait for `WebViewClient.onPageFinished()` (or a page-ready bridge signal) before calling `webView.evaluateJavascript()` after `loadUrl()`.
- **[evaluateJavascript Threading]**: Calling evaluateJavascript from background thread crashes -> Dispatch to UI thread
- **[WebView Geolocation Disabled Promise Hang]**: Disabling geolocation via `setGeolocationEnabled(false)` causes `navigator.geolocation.getCurrentPosition()` Promises to hang indefinitely; inject a JS polyfill via `evaluateJavascript` to invoke `PositionError.PERMISSION_DENIED`.
- **[WebView Geolocation Permission Hijack]**: Calling `callback.invoke(origin, true, false)` unconditionally in `onGeolocationPermissionsShowPrompt()` leaks GPS coordinates to any domain/iframe -> Validate `origin` against an allowlist and verify native `ACCESS_FINE_LOCATION` grant first.
- Override `WebChromeClient.onGeolocationPermissionsShowPrompt()` and verify app location permissions whenever enabling `webSettings.setGeolocationEnabled(true)`.
- **[WebView Global Third-Party Cookie CSRF Trap]**: Calling `CookieManager.setAcceptThirdPartyCookies(webView, true)` globally enables cross-site tracking and CSRF -> Keep it `false` by default or scope it strictly to temporary OAuth flows.

