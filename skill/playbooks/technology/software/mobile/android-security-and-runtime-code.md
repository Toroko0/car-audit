---
id: technology/software/mobile/android-security-and-runtime-code
pillar: technology
subdomain: software
tags: [android, security, dynamic-code, chaquopy, sandbox]
file_types: ["*.kt", "*.java", "AndroidManifest.xml", "*.whl"]
---

# Domain Playbook: Android Security & Runtime Code Loading

*Covers: Dynamic runtime code loading (DEX, Chaquopy Python wheels, script engines, dynamic feature modules), JNI/hybrid bridges, HTTPS pinning, WebView/Intent/ContentProvider hardening, and mobile sandbox boundary enforcement.*

## Map

* **Dynamic Execution Surface**: App runtime fetches, extracts, or loads executable assets (Python `.whl`/`.py`, DEX bytecode, native `.so` libraries, or JavaScript scripts) at runtime.
* **Bridge Boundary & Marshaling**: Data conversion and callback lifecycles between Java/Kotlin and guest runtimes (Python/JS/JNI), preventing global ref leaks and R8 symbol stripping.
* **Integrity & Origin Verification**: Remote code providers (PyPI, CDN, remote servers) require cryptographic SHA-256 hash validation and HTTPS TLS certificate pinning before extraction.
* **Sandbox & IPC Boundaries**: Unverified code execution occurs within app process memory space (`filesDir`, `codeCacheDir`); IPC (`Intent`, `ContentProvider`, `WebView`, `FileProvider`, embedded local servers) must enforce explicit origin, path, and permission boundaries.
* **Update & Fallback Lifecycles**: Failure or corruption during dynamic engine updates must trigger atomic fallback to pre-compiled bundled binaries without leaving corrupted active version flags.

## Simulate

1. **Malicious Package Injection**: Intercept dynamic code update HTTP responses (e.g., PyPI JSON release metadata) with a modified ZIP/wheel payload missing matching SHA-256 hashes. Confirm runtime rejects payload before extraction.
2. **Atomic Engine Fallback**: Corrupt or truncate a dynamically downloaded code archive mid-extraction (or simulate `am kill` / coroutine cancellation). Verify engine detects mismatch and atomically falls back to bundled asset without partial `.tmp` state.
3. **Sandbox & IPC Boundary Probe**: Verify dynamic script engines cannot access KeyStore credentials, un-scrubbed tokens, or unexported `ContentProvider` / `WebView` `@JavascriptInterface` bridges.
4. **Path Traversal Extraction Probe**: Attempt archive or `ContentProvider.openFile` extraction containing relative paths (`../`). Verify canonical path validation (`Zip Slip`) rejects extraction outside target directory.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Unverified Package Extraction** | Fetching PyPI wheels or script archives without SHA-256 matching. | Arbitrary code execution in app sandbox if mirror or transit is compromised. |
| **Non-Atomic Engine Switch** | Writing active version marker before ZIP extraction finishes. | App startup crashes in crash loop if update fails mid-download. |
| **Cleartext HTTP / Trust-All TLS** | `usesCleartextTraffic="true"`, custom `X509TrustManager`, or `handler.proceed()` in `WebView`. | Man-in-the-Middle (MitM) code injection and silent executable substitution. |
| **Unrestricted Script / Bridge Scoping** | Exposing raw Android `Context`, `@JavascriptInterface`, or JNI refs without origin/lifecycle bounds. | Script exfiltrates private DBs or leaks `JNI local/global reference table overflow`. |
| **Missing Zip Slip / Provider Path Check** | Extracting ZIPs or serving `ContentProvider.openFile` using raw entry/`lastPathSegment` names. | Directory traversal overwrites or reads internal application files. |

## Edge Cases

* **PyPI Metadata & ABI Mismatches**: PyPI wheel releases occasionally include multiple architecture targets or pre-release tags; parsing must strictly match expected target ABI (`arm64-v8a`) and verify digests.
* **Native Library Loading Interop**: Loading dynamic `.so` libraries on Android 10+ (API 29+) requires files to reside in executable app-private storage (`context.applicationInfo.nativeLibraryDir` or `codeCacheDir`).
* **Coroutine Cancellation Mid-Extraction**: Aborting update downloads during file stream copy leaves partial `.tmp` files; cleanup handlers must delete incomplete archives inside `withContext(NonCancellable)` before rethrowing `CancellationException`.
* **ProGuard/R8 Stripping of Bridge Signatures**: Aggressive minification strips methods called across JNI or Python/JS bridges unless explicitly preserved with `-keep` rules.
* **TLS Certificate Pinning & Corporate Proxies**: Updating dynamic scripts behind middleboxes can fail TLS handshakes unless explicit fallback notifications alert users (never bypass via `handler.proceed()`).

## Personas

* **Hostile Network Injector**: Attempts MitM attacks on dynamic script engine updates or WebView/TLS handshakes to execute arbitrary payloads in app context.
* **Novice Developer**: Implements dynamic engine updater without hash checking, atomic file writes, or JNI/ProGuard `-keep` rules, creating crash loops on poor networks or release builds.
* **Privacy & IPC Auditor**: Probes `AndroidManifest.xml`, `ContentProvider`, `WebView`, `Intent.parseUri`, and embedded HTTP servers for sandbox and credential leaks.
* **Play Store Policy Reviewer**: Flags `QUERY_ALL_PACKAGES`, `USE_EXACT_ALARM`, `MANAGE_EXTERNAL_STORAGE`, and `usesCleartextTraffic="true"` violations.

## Line-Level & Implementation Checks

- **Zip Slip & `ContentProvider` canonical path boundary**: Verify archive extraction and `ContentProvider.openFile` check `entryFile.canonicalPath.startsWith(targetDir.canonicalPath + File.separator)` (including the trailing separator!) before creating parent dirs or opening `ParcelFileDescriptor`.
- **SHA-256 verification before extraction & atomic flag**: Confirm downloaded wheel/DEX archives verify `MessageDigest.getInstance("SHA-256")` against expected digest *before* unzipping, and `active_version` marker is written last via temp file + `File.renameTo()`.
- **Stream cleanup, JNI refs & ProGuard `-keep`**: Check `ZipInputStream`, `InputStream`, and `HttpURLConnection` use `.use { }`, `CancellationException` cleans up `.tmp` in `NonCancellable`, JNI global refs are freed, and `proguard-rules.pro` has `-keep` rules for JNI/bridge classes.
- **TLS, WebView & Manifest hardening**: Verify `network_security_config.xml` sets `cleartextTrafficPermitted="false"`, `WebView` sets `setAllowFileAccess(false)` / `setAllowUniversalAccessFromFileURLs(false)` and never calls `handler.proceed()`, `ContentProvider` sets `exported="false"`, and embedded servers bind `127.0.0.1` with auth.
- **Trust-All `X509TrustManager` & `onReceivedSslError`**: Never use empty `checkServerTrusted`, `HostnameVerifier` returning `true`, or `handler?.proceed()`; use system defaults, custom CAs in `network_security_config.xml`, and `handler?.cancel()`.
- **Exported `ContentProvider` without permission**: Set `android:exported="false"` and `android:grantUriPermissions="true"` on sensitive `ContentProvider`s so `openFile()` is not exposed to any app.
- **Encrypted backup Keystore tag crash**: Exclude Keystore-encrypted files (`EncryptedSharedPreferences`/`SQLCipher`) in `fullBackupContent` or set `allowBackup="false"` so new devices do not restore unreadable ciphertext.

## Verification Commands

- `./gradlew testDebugUnitTest` — runs Zip Slip, SHA-256 mismatch, and atomic-fallback unit tests.
- `./gradlew lintDebug` — checks `AndroidManifest.xml` security flags, cleartext traffic, and resource leaks.
- `rg -n "-keep class" app/proguard-rules.pro 2>/dev/null || true` — verifies ProGuard keep rules cover JNI/guest runtime bridge entry points.
- `rg -n "chaquopy|packaging" app/build.gradle.kts 2>/dev/null || true` — scans Gradle configuration for embedded runtime packaging flags.
- `python3 -m py_compile assets/**/*.py` / `ruff check .` — validates bundled/dynamic Python script syntax.

## Learned Edge Cases

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
* **[API 34+ Internal Implicit Intent & `PendingIntent` Crash]**: Sending an implicit `Intent` to an unexported component or creating a `PendingIntent.FLAG_MUTABLE` with an implicit `Intent` on `targetSdk >= 34` throws `IllegalArgumentException`/`SecurityException` -> Make internal intents explicit (`setPackage`/`setComponent`) and default `PendingIntent` to `FLAG_IMMUTABLE`.
* **[WebView `shouldOverrideUrlLoading` & `Intent.parseUri` Hijack]**: Forwarding intercepted WebView URLs or `Intent.parseUri(url, URI_INTENT_SCHEME)` directly to `startActivity()` lets pages launch `intent://` or internal components -> Enforce an `http`/`https` domain allowlist, clear `component`/`selector`, strip URI grant flags, and add `CATEGORY_BROWSABLE`.
* **[Unauthenticated `@JavascriptInterface` Without Origin Check]**: Exposing `@JavascriptInterface` methods to any URL loaded in a `WebView` lets untrusted pages trigger privileged actions -> Restrict bridge methods to an explicit HTTPS origin allowlist and require user confirmation.
* **[Biometric Keystore `InvalidKeyException` OEM Quirk]**: Catching only `KeyPermanentlyInvalidatedException` when initializing a biometric `Cipher` crashes on OEM devices that throw a plain `InvalidKeyException` -> Catch `InvalidKeyException` as well and prompt re-authentication/re-enrollment.
* **[`FLAG_SECURE` Missing on `Dialog` Windows]**: Setting `FLAG_SECURE` on an `Activity` does not protect `Dialog` windows, which use separate `Window` instances -> Apply `FLAG_SECURE` explicitly on every sensitive `Dialog.getWindow()`.
* **[`FileProvider` ClipData URI Read Denial]**: Setting `FLAG_GRANT_READ_URI_PERMISSION` only on the root `ACTION_SEND` intent can fail to propagate to chooser targets -> Set `intent.clipData = ClipData.newRawUri("", uri)` alongside `FLAG_GRANT_READ_URI_PERMISSION`.
* **[Play Store Restricted Permissions (`USE_EXACT_ALARM` / `MANAGE_EXTERNAL_STORAGE`)]**: Declaring `USE_EXACT_ALARM` (non-clock/calendar) or `MANAGE_EXTERNAL_STORAGE` (general file/photo access) triggers automated Play Store rejection -> Use `SCHEDULE_EXACT_ALARM`/`WorkManager` and Android Photo Picker (`PickVisualMedia`) or SAF.
* **[Unauthenticated Embedded Server Binding `0.0.0.0`]**: Starting an embedded HTTP/WebSocket server (Ktor/NanoHTTPD) without specifying `127.0.0.1` or auth exposes control endpoints to the LAN -> Bind `127.0.0.1` for local-only use or enforce token authentication on all routes.
* **[JNI Global Reference Table Overflow]**: Retaining JNI global refs across native-to-managed callback loops without freeing them causes `JNI local/global reference table overflow` OOM crashes -> Release global refs deterministically in `finally`/cleanup hooks.
* **[Default `taskAffinity` Enabling StrandHogg Task Hijacking]**: Leaving default `taskAffinity` on exported `Activity` components lets malicious apps overlay phishing screens onto the app's task stack -> Set `android:taskAffinity=""` in `<application>` or on sensitive `Activity` declarations.
* **[`FileProvider` `<root-path>` Filesystem Exposure]**: Configuring `<root-path name="..." path="." />` in `file_paths.xml` exposes the entire device/app filesystem (including `shared_prefs` and databases) if a URI path is attacker-controlled -> Use narrow subdirectories like `<files-path name="exports" path="exports/" />` or `<cache-path>` and validate filenames before building URIs.
* **[`SharedPreferences` `MODE_WORLD_READABLE` / `MODE_WORLD_WRITEABLE`]**: Passing `MODE_WORLD_READABLE` or `MODE_WORLD_WRITEABLE` to `getSharedPreferences()` throws `SecurityException` on `targetSdk >= 24` and exposes app data on older APIs -> Always use `Context.MODE_PRIVATE` (and `EncryptedSharedPreferences` for sensitive tokens) and share data via `FileProvider` or `ContentProvider`.
- **[Android 10+ Clipboard Background Read Denial]**: Reading `clipboardManager.primaryClip` from a background Service/Worker without window focus silently returns `null` -> Read clipboard only in `Activity.onResume()` with focus, or use `SmsRetriever` for OTPs.
- Requesting READ_MEDIA_VISUAL_USER_SELECTED on Android 14+ (API 34+) grants temporary access to selected photos/videos that expires when app process stops -> Re-query MediaStore or use the Android Photo Picker with ActivityResultContracts.PickVisualMedia for persistent media access.
- Accessing the Camera or Microphone from a background service without a foreground type silently fails or throws. Fix: Run a Foreground Service with oregroundServiceType="camera|microphone".
- **[AES-CBC / ECB Padding Oracle & Pattern Leak]**: Using `AES/CBC/PKCS5Padding` or `AES/ECB` for local encryption exposes data to padding-oracle or block-pattern attacks -> Use AEAD exclusively via `Cipher.getInstance("AES/GCM/NoPadding")`.
- **[AES-GCM Static IV Reuse]**: Hardcoding a static or zeroed IV (`ByteArray(12)`) with `GCMParameterSpec` breaks AES-GCM confidentiality and integrity across encryptions -> Let Android Keystore generate a fresh random `cipher.iv` per encryption and store it with the ciphertext.
- **[`AlarmManager` `PendingIntent` cancellation mismatch]**: - **`AlarmManager` `PendingIntent` cancellation mismatch**: Recreating a `PendingIntent` with a slightly different `Intent` action, class, or data URI fails `Intent.filterEquals()` and leaves the alarm active; centralize `PendingIntent` creation in one factory and verify with `FLAG_NO_CREATE`.
- **[AndroidKeyStore Background Authentication Crash]**: Setting `setUserAuthenticationRequired(true)` without a validity duration throws `UserNotAuthenticatedException` in background `WorkManager` jobs -> Configure `setUserAuthenticationParameters(timeoutSeconds, ...)` or use a separate non-auth-bound key for background work.
- **[API 34+ Dynamic `BroadcastReceiver` Export Crash]**: Calling `Context.registerReceiver()` on `targetSdk >= 34` without `RECEIVER_EXPORTED` or `RECEIVER_NOT_EXPORTED` for non-system broadcasts throws `SecurityException` -> Pass `ContextCompat.RECEIVER_NOT_EXPORTED` (internal) or `RECEIVER_EXPORTED` (cross-app) explicitly.
- **[API 34+ `mediaPlayback` FGS silent kill]**: - **API 34+ `mediaPlayback` FGS silent kill**: Running `Media3`/`MediaSession` background audio on `targetSdk >= 34` without `FOREGROUND_SERVICE_MEDIA_PLAYBACK` permission and `foregroundServiceType="mediaPlayback"` throws `SecurityException`; declare both in `AndroidManifest.xml`.
- **[API 34+ `MediaProjection` Token Reuse Denial]**: Reusing a cached `MediaProjection` consent intent token for a new capture session on Android 14+ throws `SecurityException` -> Request a fresh `createScreenCaptureIntent()` prompt for each capture session.
- **[setImageViewBitmap Memory]**: High-res bitmap in RemoteViews exhausts memory -> Load downsampled image from FileProvider URI instead of raw bitmap
- Request and verify `Manifest.permission.RECORD_AUDIO` at runtime (API 23+) before instantiating `android.media.audiofx.Visualizer(audioSessionId)`.
- **[AudioPlaybackCaptureConfiguration Missing MediaProjection and Permission]**: Building `AudioPlaybackCaptureConfiguration.Builder(mediaProjection)` on Android 10+ (API 29+) without both `RECORD_AUDIO` runtime permission and an active `MediaProjection` token (plus `FOREGROUND_SERVICE_MEDIA_PROJECTION` on API 34+) throws `SecurityException` or `UnsupportedOperationException` -> Request `RECORD_AUDIO` and user `MediaProjection` consent, and declare `foregroundServiceType="mediaProjection"` on the capturing service.
- **[Android Autofill Hierarchy Traversal Not Disabled by IMPORTANT_FOR_AUTOFILL_NO]**: Setting `IMPORTANT_FOR_AUTOFILL_NO` on a container view only excludes the container itself while still allowing the Autofill framework to traverse and scan sensitive child views -> Use `View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS` (`android:importantForAutofill="noExcludeDescendants"`) on the root container or `window.decorView` to exclude the entire subtree.
- **[BiometricPrompt CryptoObject Concurrency Race]**: Calling `BiometricPrompt.authenticate(CryptoObject)` concurrently while a previous authentication session is pending cancellation triggers `IllegalStateException` or silent decryption failures on API 30+ due to hardware keystore session locking -> Enforce strict state gating and mutual exclusion around `BiometricPrompt` invocation and cancellation callbacks.
- **[BiometricPrompt KeyPermanentlyInvalidatedException]**: Accessing encrypted Cipher objects via BiometricPrompt.CryptoObject after biometric enrollment changes (e.g. new fingerprint added) throws KeyPermanentlyInvalidatedException. -> Catch KeyPermanentlyInvalidatedException during Keystore cipher initialization, delete the invalidated key, and force a secure key re-enrollment flow.
- **[canAuthenticate BIOMETRIC_ERROR_NONE_ENROLLED]**: App assumes biometric is hardware unavailable -> Handle BIOMETRIC_ERROR_NONE_ENROLLED by prompting user to enroll
- **[Biometric CancelSignal]**: Cancelling triggers onError with ERROR_CANCELED -> Handle ERROR_CANCELED gracefully without showing error UI
- **[BiometricPrompt CryptoObject Mutual Exclusion with DEVICE_CREDENTIAL]**: Calling `biometricPrompt.authenticate(promptInfo, cryptoObject)` when `PromptInfo` includes `DEVICE_CREDENTIAL` in `setAllowedAuthenticators()` (e.g., `BIOMETRIC_STRONG | DEVICE_CREDENTIAL`), or calling `setNegativeButtonText()` alongside `DEVICE_CREDENTIAL`, throws `IllegalArgumentException` at runtime -> Use `BIOMETRIC_STRONG` alone (with `setNegativeButtonText()`) when passing a `CryptoObject`, or omit `CryptoObject` and `setNegativeButtonText()` when allowing `DEVICE_CREDENTIAL` fallback.
- **[Android 12+ BLUETOOTH_SCAN Location Prompt & Filtered Beacons (neverForLocation)]**: Declaring `BLUETOOTH_SCAN` on API 31+ without `android:usesPermissionFlags="neverForLocation"` forces apps to also request `ACCESS_FINE_LOCATION` for BLE scanning, while adding `neverForLocation` filters out location-identifying BLE beacons -> Add `android:usesPermissionFlags="neverForLocation"` to `BLUETOOTH_SCAN` when scanning non-location peripherals, and omit it (requesting `ACCESS_FINE_LOCATION`) only when beacon positioning is required.
- **[startDiscovery API 31+]**: Missing BLUETOOTH_SCAN permission causes SecurityException -> Request BLUETOOTH_SCAN on API 31+
- **[Bundle getSerializable Deprecated Untyped Overload]**: Calling `bundle.getSerializable(String)` on Android 13+ (API 33+) uses the deprecated untyped overload without type-checked deserialization -> Use `BundleCompat.getSerializable(bundle, key, MySerializable::class.java)` (or `getSerializable(key, Class)` on API 33+), and prefer `Parcelable` over `Serializable` for IPC performance.
- **[`ClipData` URI Revocation Crash]**: Caching ephemeral `content://` URIs from `ACTION_SEND` `clipData` across process restarts throws `SecurityException` when re-read -> Copy the stream to `cacheDir` immediately or catch `SecurityException` gracefully.
- Add `Modifier.semantics { password() }` to custom PIN, passcode, or masked credential input Composables so TalkBack does not speak entered digits aloud.
- **[ClipboardManager Null]**: getPrimaryClip returns null if clipboard is empty -> Null check before accessing clip items
- **[openFile Mode]**: Opening read-only asset with 'rw' mode throws SecurityException -> Parse mode string and return read-only ParcelFileDescriptor for 'r'
- **[ContentProvider Unrestricted `grantUriPermissions` Leak]**: Declaring `android:grantUriPermissions="true"` without `<grant-uri-permission>` or `<path-permission>` lets any caller with one granted URI traverse and read unintended provider paths -> Set `android:grantUriPermissions="false"` and whitelist only safe paths with `<grant-uri-permission android:pathPrefix="..." />`.
- **[`ContentResolver.query` Parameter SQL Injection]**: Interpolating user or external input directly into the `selection` string of `ContentResolver.query()` exposes the underlying SQLite engine to SQL injection -> Use parameterized placeholders (`"display_name = ?"`) and pass values via `selectionArgs`.
- Pass `Context.RECEIVER_EXPORTED` or `Context.RECEIVER_NOT_EXPORTED` (or use `ContextCompat.registerReceiver()`) when registering runtime `BroadcastReceiver`s for non-system broadcasts on apps targeting API 34+.
- **[WebView CookieManager Third-Party Cookies Disabled by Default]**: Embedding an OAuth, SSO, or payment widget in a `WebView` without calling `CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)` (default `false` on API 21+) silently drops cross-site session cookies -> Enable `setAcceptThirdPartyCookies(webView, true)` only on trusted `WebView` instances that require cross-origin cookies, and call `CookieManager.getInstance().flush()` after critical auth flows.
- **[Coroutine `runInterruptible` Room database deadlock]**: - **Coroutine `runInterruptible` Room database deadlock**: Wrapping blocking SQLite/Room transactions in `runInterruptible { ... }` can interrupt the thread while holding a native SQLite WAL lock, permanently deadlocking DB queries; use Room's native `suspend fun` DAOs instead.
- **[CredentialManager Uncaught GetCredentialException on User Dismissal]**: Calling `credentialManager.getCredential(context, request)` without catching `GetCredentialException` (including `GetCredentialCancellationException` when the user dismisses the bottom sheet) crashes the sign-in coroutine -> Wrap `getCredential()` in `try { ... } catch (e: GetCredentialException)` and pass an `Activity` context (not `Application` context) so the system credential picker UI can attach properly.
- **[Direct Boot UserManager isUserUnlocked Credential-Encrypted Storage Crash]**: Accessing default credential-encrypted `SharedPreferences` or Room databases inside a `directBootAware` `BroadcastReceiver`/`Service` before `UserManager.isUserUnlocked()` is `true` throws `IllegalStateException` -> Check `userManager.isUserUnlocked` (API 24+) before reading credential-encrypted storage, use `createDeviceProtectedStorageContext()` for Direct Boot data, and listen for `Intent.ACTION_USER_UNLOCKED`.
- **[`DownloadManager` `Cursor` memory leak]**: - **`DownloadManager` `Cursor` memory leak**: Polling `DownloadManager.query()` in a loop without closing the returned SQLite `Cursor` leaks native cursor memory and triggers OOM; wrap every `query()` call in `cursor.use { ... }`.
- **[DragAndDropPermissions Outside ACTION_DROP]**: Calling `Activity.requestDragAndDropPermissions(DragEvent)` outside `DragEvent.ACTION_DROP` (such as in `ACTION_DRAG_STARTED` or asynchronously after `onDrag()` returns) returns `null`, causing subsequent `ContentResolver.openInputStream()` calls on dropped `ClipData` URIs to fail with `SecurityException` -> Call `requestDragAndDropPermissions(event)` synchronously inside the `DragEvent.ACTION_DROP` branch, check for `null`, and call `release()` once URI reading completes.
- **[Security Storage]**: Calling EncryptedSharedPreferences.create on the main thread -> Causes heavy cryptographic key generation overhead leading to ANRs; offload initialization to Dispatchers.IO.
- **[FileProvider `FLAG_GRANT_WRITE_URI_PERMISSION` Overwrite Hijack]**: Granting `FLAG_GRANT_WRITE_URI_PERMISSION` alongside `ACTION_VIEW` or `ACTION_SEND` lets untrusted external apps overwrite or truncate your shared `FileProvider` files -> Grant only `FLAG_GRANT_READ_URI_PERMISSION` unless two-way editing (`ACTION_EDIT`) is explicitly required.
- Never pass `file://` URIs in an `Intent` to another app on API 24+; use `FileProvider.getUriForFile()` to generate a `content://` URI with `FLAG_GRANT_READ_URI_PERMISSION`.


- **[AGP 9 `packageScope` Masks Missing R8 Rules]**: Treat AGP 9 `optimization { packageScope = setOf("androidx.**", "kotlin.**", "kotlinx.**") }` as a false-green R8 signal for app-package code; explicitly verify `-keepclassmembers` rules for every `@JavascriptInterface` class and `res/raw/keep.xml` (or direct `R.string.*` references) for `getIdentifier()` string lookups before expanding scope.
