---
id: technology/software/mobile/android-security-and-runtime-code-part-2
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Security And Runtime Code (Part 2)

*Covers: Additional edge cases overflowed from `android-security-and-runtime-code.md`.*

## Map
- Identify modules, entry points, and configuration relevant to android security and runtime code (part 2).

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
- **[Health Connect Permission Request via PermissionController Contract]**: Attempting to request Health Connect permissions with standard `ActivityResultContracts.RequestMultiplePermissions` fails because Health Connect uses its own permission UI -> Query `healthConnectClient.permissionController.getGrantedPermissions()` in a coroutine and launch `PermissionController.createRequestPermissionResultContract()` synchronously from a user action.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Wrap implicit `Intent` launches (`startActivity()` or `ActivityResultLauncher.launch()`) in `try/catch (ActivityNotFoundException)` and provide a user-facing fallback.
- **[InstallReferrerClient endConnection Leak]**: Calling `InstallReferrerClient.startConnection()` every cold start or omitting `endConnection()` in `onInstallReferrerSetupFinished()` leaks the Play Store AIDL binding; persist the referrer once and always call `endConnection()`.
- Set `Intent.FLAG_GRANT_READ_URI_PERMISSION` on the inner target `Intent` (and attach `ClipData.newUri` when needed) before passing it to `Intent.createChooser()` for `FileProvider` `content://` URIs.
- **[JobScheduler 100-Job Quota `IllegalStateException`]**: Scheduling dozens of granular `JobScheduler` or distinct `WorkManager` tasks hits the OS 100-job per-UID limit and throws `IllegalStateException` -> Batch granular work into a local Room/SQLite queue processed by one `WorkManager` job via `ExistingWorkPolicy.APPEND`.
- **[KeyGenParameterSpec Biometric Enrollment Invalidation Crash]**: Generating an Android Keystore key with `KeyGenParameterSpec.Builder.setInvalidatedByBiometricEnrollment(true)` (default `true` on API 24+) without catching `KeyPermanentlyInvalidatedException` when initializing `Cipher` causes crashes whenever the user enrolls a new fingerprint or face -> Catch `KeyPermanentlyInvalidatedException`, delete the invalidated key alias, and prompt the user to re-authenticate and re-enroll biometric credentials.
- Calling KeyGenParameterSpec Builder setAttestationChallenge without handling StrongBox hardware backing throws ProviderException on unsupported devices. Fall back to software attestation or check StrongBox availability first.
- Invoking KeyguardManager createConfirmDeviceCredentialIntent on API 30+ without checking device security state returns null or throws ActivityNotFoundException. Use BiometricPrompt Builder setAllowedAuthenticators with DEVICE_CREDENTIAL for API 30+.
- **[AES GCM IV]**: Reusing IV for AES-GCM breaches security -> Always generate a random IV for encryption and store it with the ciphertext
- **[Keystore Biometric Authentication Timeout]**: Keys generated with `setUserAuthenticationRequired(true)` and a non-zero `setUserAuthenticationValidityDurationSeconds()` on Android 9 (API 28) can become permanently locked if the device has no secure lock screen set, or if biometric hardware fails silently -> Wrap `Cipher.init` in a try-catch for `UserNotAuthenticatedException` and gracefully fallback to prompting the user or re-authenticating.
- Omit `GCMParameterSpec` (and any caller-provided IV) when calling `Cipher.init(Cipher.ENCRYPT_MODE, key)` with an Android Keystore key, and read `cipher.iv` afterward for storage alongside the ciphertext.
- Initializing many hardware Keystore Ciphers concurrently crashes the Keystore daemon. Fix: Add a concurrency lock (Semaphore) or retry-with-backoff around Keystore Cipher.init().
- **[Keystore Ghost Entry `deleteEntry` Logout Failure]**: Clearing `SharedPreferences` and local DBs on logout without calling `KeyStore.deleteEntry(alias)` leaves cryptographic keys and biometric tokens intact across accounts -> Explicitly call `keyStore.deleteEntry(alias)` for all session keys during logout.
- Always call `keyStore.load(null)` on `KeyStore.getInstance("AndroidKeyStore")` before calling `getKey()`, `getEntry()`, or `containsAlias()`.
- Call `setDigests(KeyProperties.DIGEST_SHA256, ...)` on `KeyGenParameterSpec.Builder` when generating an Android Keystore key with `PURPOSE_SIGN`.
- **[KeyStore getEntry Cast]**: Casting PrivateKeyEntry to SecretKeyEntry crashes -> Verify entry type using instanceof before casting
- Do not set `setUnlockedDeviceRequired(true)` on Android Keystore keys that must be accessed from background workers or push handlers while the device is locked, or handle `UserNotAuthenticatedException` gracefully.
- **[MediaProjection Callback Registration and Single-Use Token]**: Calling `MediaProjection.createVirtualDisplay()` on Android 14+ (API 34) without first registering a `MediaProjection.Callback`, or reusing a `MediaProjection` token after `stop()` or across multiple `createVirtualDisplay()` calls, throws `IllegalStateException` or `SecurityException` -> Register `MediaProjection.Callback` via `registerCallback()` before `createVirtualDisplay()`, handle `onStop()` to tear down virtual displays, and request a fresh consent intent per capture session.
- **[Scoped Storage SecurityException Modifying Other Apps' Media Without MediaStore.createWriteRequest]**: Attempting to overwrite or delete shared-storage media URIs owned by another app on Android 11+ (API 30+) without user consent throws `RecoverableSecurityException` / `SecurityException` -> Use `MediaStore.createWriteRequest(contentResolver, uris)` or `MediaStore.createDeleteRequest(contentResolver, uris)` to obtain a `PendingIntent` and launch it via `IntentSenderRequest` for user approval.
- **[Native Heap Pointer Tagging Compatibility]**: On Android 11+ (API 30+), top-byte pointer tagging is enabled by default for native heap allocations. Passing tagged pointers to legacy native libraries that check the top byte (expecting 0x00) causes crashes (SIGSEGV) -> Set ndroid:allowNativeHeapPointerTagging="false" in the <application> manifest tag when linking legacy unpatched C and C++ libraries until they mask pointers properly.
- **[NetworkSecurityConfig Cleartext Traffic Bypass]**: Setting `cleartextTrafficPermitted="false"` in `network_security_config.xml` applies to `HttpURLConnection` and `OkHttp`, but third-party native libraries utilizing bare sockets may ignore this -> Enforce TLS strictly at the application layer or use VPN service restrictions for deeply nested native traffic.
- Specifying overridePins true in networkSecurityConfig trust-anchors bypasses certificate pinning for custom user certificates. Omit overridePins or isolate custom certificates to debug builds only.
- **[NetworkSecurityConfig User Trust Production Compromise]**: Placing `<certificates src="user"/>` inside `<base-config>` or `<domain-config>` instead of `<debug-overrides>` lets anyone install a user CA and MitM production HTTPS traffic -> Restrict user-installed CA trust strictly to `<debug-overrides>`.
- Use `PendingIntent.FLAG_MUTABLE` (rather than `FLAG_IMMUTABLE`) for the `PendingIntent` passed to `NfcAdapter.enableForegroundDispatch()` on API 31+.
- Always null-check `NfcAdapter.getDefaultAdapter(context)` before calling `isEnabled()` or `enableForegroundDispatch()`.
- Store device-bound tokens, cryptographic keys, and ephemeral caches in `context.noBackupFilesDir` rather than `context.filesDir` (unless explicitly excluded via backup rules).
- Declare `android.permission.USE_FULL_SCREEN_INTENT` in `AndroidManifest.xml` (API 29+) and check `NotificationManager.canUseFullScreenIntent()` on API 34+ before relying on `setFullScreenIntent()` in non-call or non-alarm apps.
- **[OkHttp Authenticator Redirect Host Check]**: Blindly attaching a refreshed `Authorization` header inside `OkHttp` `Authenticator` after a 401 redirect leaks tokens to third-party hosts; validate `response.request.url.host` against your trusted backend domain first.
- **[OkHttp Disk Cache PII Leakage]**: Enabling disk `Cache` on an authenticated `OkHttpClient` writes PII/tokens to unencrypted disk when endpoints omit `Cache-Control: no-store`; force `no-store` via an `Interceptor` or use a separate cacheless client.
- **[PackageManager Queries Declaration API 30+]**: Calling `PackageManager.resolveActivity()` or `queryIntentActivities()` on API 30+ without `<queries>` in `AndroidManifest.xml` returns `null`/empty even when installed; declare explicit `<queries>` entries for queried intents/packages.
- Use `PendingIntent.FLAG_MUTABLE` (rather than `FLAG_IMMUTABLE`) for the `IntentSender` passed to `PackageInstaller.Session.commit()` on API 31+.
- **[Deprecated GET_SIGNATURES Failing on APK Key Rotation (Use GET_SIGNING_CERTIFICATES)]**: Using deprecated `PackageManager.GET_SIGNATURES` on Android 9+ (API 28+) ignores APK Signature Scheme v3 key rotation and can fail certificate verification -> Use `PackageManager.GET_SIGNING_CERTIFICATES` with `packageInfo.signingInfo` (checking `hasPastSigningCertificates()` / `signingCertificateHistory` vs `apkContentsSigners`), or call `PackageManager.hasSigningCertificate()`.
- **[Deprecated getInstallerPackageName Migration to getInstallSourceInfo (API 30+)]**: Calling deprecated `PackageManager.getInstallerPackageName()` on Android 11+ (API 30+) misses initiating/originating installer distinctions -> Gate on `Build.VERSION.SDK_INT >= Build.VERSION_CODES.R` and call `packageManager.getInstallSourceInfo(packageName).installingPackageName`, falling back to `getInstallerPackageName()` on API <= 29.
- **[IPC Caller Verification via PackageManager.hasSigningCertificate(CERT_INPUT_SHA256)]**: Comparing `PackageManager.GET_SIGNATURES` arrays manually for IPC caller validation fails when an app rotates its signing key via APK Signature Scheme v3 -> On API 28+, verify callers (`Binder.getCallingUid()`) using `packageManager.hasSigningCertificate(uid, sha256Bytes, PackageManager.CERT_INPUT_SHA256)`, which checks the full signing certificate lineage.
- Include `PackageManager.MATCH_DISABLED_COMPONENTS` when querying `PackageManager` for activities, services, or receivers that may have been disabled at runtime via `setComponentEnabledSetting()`.
- **[PackageManager getPackageInfo Deprecated Int Flags on API 33+]**: Calling `packageManager.getPackageInfo(packageName, int)` on Android 13+ (API 33+) uses the deprecated `int` overload, which fails to accept 64-bit `PackageManager.PackageInfoFlags` -> Gate on `Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU` and call `getPackageInfo(packageName, PackageManager.PackageInfoFlags.of(flags.toLong()))`, falling back to the `int` overload only on API 32 and below.
- Launching an `Activity` via `PendingIntent` from a background context on Android 14+ (API 34+) is silently blocked by default unless the creator or sender opts in via `ActivityOptions.setPendingIntentBackgroundActivityStartMode()`. Pass `ActivityOptions` with `MODE_BACKGROUND_ACTIVITY_START_ALLOWED` (or `MODE_BACKGROUND_ACTIVITY_START_ALLOW_IF_VISIBLE` on API 35+) when background-to-foreground handoff is intentionally required.
- **[`PendingIntent.FLAG_MUTABLE` `fillIn()` Hijacking]**: Passing a `FLAG_MUTABLE` `PendingIntent` with an implicit `Intent` allows external receivers to overwrite action/data via `intent.fillIn()` and execute with your app's privileges -> Use `FLAG_IMMUTABLE`, or bind mutable intents explicitly with `intent.setPackage(context.packageName)`.
- **[PhotoPicker URI persistable permission crash]**: - **PhotoPicker URI persistable permission crash**: Calling `takePersistableUriPermission()` on URIs from `PickVisualMedia` throws `SecurityException` because PhotoPicker URIs are ephemeral; copy the stream to app-specific cache immediately for background uploads, or use `ACTION_OPEN_DOCUMENT` if persistence is required.
- **[PiP `RemoteAction` intent collision]**: - **PiP `RemoteAction` intent collision**: Reusing `requestCode = 0` across `PictureInPictureParams` `RemoteAction` `PendingIntent`s overwrites earlier actions so buttons trigger the wrong command; assign unique `requestCode`s with `FLAG_IMMUTABLE`.
- **[Play Integrity Client-Side Spoofing]**: Verifying `IntegrityManager` tokens locally on the Android client is trivially bypassed via Frida/Xposed hooks -> Send the raw token over HTTPS to a trusted backend for decryption and verdict validation.
- **[Play Integrity API Failure in Off-Play / Debug Builds Without setCloudProjectNumber]**: Calling `IntegrityManager.requestIntegrityToken()` without `setCloudProjectNumber(projectNumber)` works for Play-distributed builds linked in Play Console, but fails on sideloaded, off-Play, or debug-package builds -> Supply `.setCloudProjectNumber(cloudProjectNumber)` on `IntegrityTokenRequest.builder()` whenever testing or distributing outside Google Play.
- **[Play Integrity StandardIntegrityTokenProvider Reuse]**: Calling `StandardIntegrityManager.prepareIntegrityToken()` on every API request adds 1-3s latency and hits quota limits; warm up once at session start, reuse `StandardIntegrityTokenProvider`, and re-prepare only on `INTEGRITY_TOKEN_PROVIDER_INVALID`.
- **[Play Store `READ_SMS` / `READ_CALL_LOG` Rejection]**: Declaring `READ_SMS`, `RECEIVE_SMS`, or `READ_CALL_LOG` without being the default SMS/Phone handler triggers Play Store rejection -> Use `SmsRetriever` / SMS User Consent API for OTPs and `CallScreeningService` for caller ID.
- **[Raw `file://` URI Exposure (`FileUriExposedException`)]**: Passing raw `file://` URIs in `Intent` extras (`EXTRA_STREAM`) on API 24+ throws `FileUriExposedException` -> Use `FileProvider.getUriForFile()` for a `content://` URI with `FLAG_GRANT_READ_URI_PERMISSION`.
- **[Android 11+ READ_PHONE_NUMBERS Required Instead of READ_PHONE_STATE for getLine1Number()]**: Requesting `READ_PHONE_STATE` on apps targeting API 30+ (and API 33+) no longer grants access to `TelephonyManager.getLine1Number()`, throwing `SecurityException` -> Declare and request `Manifest.permission.READ_PHONE_NUMBERS` at runtime when reading the device phone number, reserving `READ_PHONE_STATE` for call/network state.
- **[Play Policy Rejection & SecurityException on ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS]**: Launching `Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` without declaring `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` throws `SecurityException` (or triggers Google Play policy rejection when not strictly required by core functionality) -> Check `powerManager.isIgnoringBatteryOptimizations(packageName)` first, use `WorkManager` / FCM for normal background work, and only declare `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` for Play-exempt core use cases.
- **[RingtoneManager Playback Lifecycle and Media Permission]**: Calling `RingtoneManager.getRingtone()` with a custom external-storage audio URI on Android 13+ (API 33) without `READ_MEDIA_AUDIO` (or `READ_EXTERNAL_STORAGE` on older APIs) falls back or fails silently, and omitting `Ringtone.stop()` on teardown leaves audio looping -> Request `READ_MEDIA_AUDIO` on API 33+ for user-selected audio URIs, check for `null` return from `getRingtone()`, and call `ringtone.stop()` in `onStop()`/`onDestroy()`.
- **[Room `fallbackToDestructiveMigration` production data wipe]**: - **Room `fallbackToDestructiveMigration` production data wipe**: Shipping `fallbackToDestructiveMigration()` in production silently deletes the entire SQLite database on any schema version bump; write explicit `Migration(v1, v2)` paths or `@AutoMigration` specs.
- **[Room `ForeignKey` full-table scan contention]**: - **Room `ForeignKey` full-table scan contention**: Defining a `@ForeignKey` on a child Room `@Entity` without `@Index` on the referencing column forces SQLite full-table scans and DB lock contention on parent updates/deletes; always add `indices = [Index(value = ["parent_id"])]`.

