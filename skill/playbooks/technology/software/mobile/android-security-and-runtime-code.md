---
id: android-security-and-runtime-code
pillar: technology
subdomain: mobile
tags: [android, security, dynamic-code, chaquopy, python, dex, sandbox, checksum]
file_types: ["*.kt", "*.java", "AndroidManifest.xml", "*.py", "build.gradle.kts", "build.gradle"]
---

# Domain Playbook: Android Security & Runtime Code Loading

*Covers: Dynamic runtime code loading (DEX, Chaquopy Python wheels, script engines, dynamic feature modules), HTTPS pinning, signature validation, and mobile sandbox boundary enforcement.*

## Map

* **Dynamic Execution Surface**: App runtime fetches, extracts, or loads executable assets (Python `.whl`/`.py`, DEX bytecode, native `.so` libraries, or JavaScript scripts) at runtime.
* **Integrity & Origin Verification**: Remote code providers (PyPI, CDN, remote servers) require cryptographic SHA-256 hash validation and HTTPS TLS certificate pinning before extraction.
* **Sandbox & Storage Boundaries**: Unverified code execution occurs within app process memory space (`filesDir`, `codeCacheDir`). Untrusted code has full access to internal app storage and network sockets unless isolated.
* **Update & Fallback Lifecycles**: Failure or corruption during dynamic engine updates must trigger atomic fallback to pre-compiled bundled binaries without leaving corrupted active version flags.

## Simulate

1. **Malicious Package Injection**: Intercept dynamic code update HTTP responses (e.g., PyPI JSON release metadata) with a modified ZIP payload missing matching SHA-256 hashes. Confirm runtime rejects payload before extraction.
2. **Atomic Engine Fallback**: Corrupt or truncate a dynamically downloaded code archive mid-extraction. Verify engine detects file mismatch and atomically falls back to bundled asset.
3. **Sandbox Storage Isolation**: Verify dynamic script engines run without access to sensitive KeyStore credentials or un-scrubbed API tokens.
4. **Path Traversal Extraction Probe**: Attempt archive extraction containing relative paths (`../`). Verify canonical path validation (`Zip Slip`) rejects extraction outside target directory.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Unverified Package Extraction** | Fetching PyPI wheels or script archives without SHA-256 matching. | Arbitrary code execution in app sandbox if mirror or transit is compromised. |
| **Non-Atomic Engine Switch** | Writing active version marker before ZIP extraction finishes. | App startup crashes in crash loop if update fails mid-download. |
| **Cleartext HTTP Downloads** | Fetching dynamic engine binaries over `http://` instead of `https://`. | Man-in-the-Middle (MitM) code injection and silent executable substitution. |
| **Unrestricted Script Scoping** | Exposing raw Android `Context` or native bindings to dynamic scripts. | Dynamic script engine exfiltrates app private databases or shared preferences. |
| **Missing Zip Slip Check** | Extracting ZIP archives using entry names directly without canonical path validation. | Directory traversal overwrites internal application files or libraries. |

## Edge Cases

* **PyPI Metadata Mismatches**: PyPI wheel releases occasionally include multiple architecture targets or pre-release tags; parsing must strictly match expected target ABI (`arm64-v8a`) and verify digests.
* **Native Library Loading Interop**: Loading dynamic `.so` libraries on Android 10+ (API 29+) requires files to reside in executable app-private storage (`context.applicationInfo.nativeLibraryDir` or `codeCacheDir`).
* **Coroutine Cancellation Mid-Extraction**: Aborting update downloads during file stream copy leaves partial `.tmp` files; cleanup handlers must delete incomplete archives on cancellation.
* **TLS Certificate Pinning Failures**: Updating dynamic scripts behind middleboxes or corporate proxies can fail TLS handshakes unless explicit fallback notifications alert users.

## Personas

* **Hostile Network Injector**: Attempts MitM attacks on dynamic script engine updates to execute arbitrary payload in app context.
* **Novice Developer**: Implements dynamic engine updater without hash checking or atomic file writes, creating crash loops on poor network connections.
* **Privacy Auditor**: Verifies no sensitive user data or credentials leak to third-party dynamic execution environments.

## Line-Level & Implementation Checks
- **Zip Slip canonical path boundary**: Verify archive extraction checks `entryFile.canonicalPath.startsWith(targetDir.canonicalPath + File.separator)` (including the trailing separator!) before creating parent dirs or writing bytes.
- **SHA-256 verification before extraction & atomic flag**: Confirm downloaded wheel/DEX archives verify `MessageDigest.getInstance("SHA-256")` against expected digest *before* unzipping, and `active_version` marker is written last via temp file + `renameTo()`.
- **Stream cleanup & `NonCancellable` teardown**: Check `ZipInputStream`, `InputStream`, and `HttpURLConnection` use Kotlin `.use { }` blocks, and `catch (e: CancellationException)` cleans up `.tmp` files inside `withContext(NonCancellable)` before rethrowing `e`.
- **TLS & cleartext enforcement**: Verify `AndroidManifest.xml` sets `android:usesCleartextTraffic="false"` and dynamic download URLs enforce `https://` with exact host equality (`url.host == expectedHost`), never `url.contains(...)`.

## Verification Commands
- `./gradlew testDebugUnitTest` — runs Zip Slip, SHA-256 mismatch, and atomic-fallback unit tests.
- `./gradlew lintDebug` — checks `AndroidManifest.xml` security flags, cleartext traffic, and resource leaks.
- `python3 -m py_compile assets/**/*.py` / `ruff check .` — validates bundled/dynamic Python script syntax.

## Learned Edge Cases

* **[Dynamic Wheel SHA-256 Bypass]**: Extracting downloaded Python wheels directly without verifying `expectedSha256` digest against PyPI release metadata allows execution of modified archives -> Enforce SHA-256 check before unzipping.
* **[Non-Atomic Active Version Flag]**: Writing `active_version.txt` before verifying extracted script integrity corrupts engine state on network drop -> Write version flag only after hash verification and directory extraction complete.
* **[Unauthenticated `@JavascriptInterface` Without Origin Check]**: Exposing `@JavascriptInterface` methods (e.g., repo/plugin installers) to any URL loaded in a `WebView` lets untrusted pages trigger privileged actions -> Restrict bridge methods to an explicit HTTPS origin allowlist and require user confirmation.
* **[`WebViewClient.onReceivedSslError` Calling `handler.proceed()`]**: Unconditionally invoking `handler?.proceed()` inside `onReceivedSslError` disables TLS certificate validation for all `WebView` requests and enables MitM -> Call `handler?.cancel()` (or `super.onReceivedSslError`) so invalid certificates are rejected.
* **[`ContentProvider.openFile` `lastPathSegment` Path Traversal]**: Passing `uri.lastPathSegment` directly to `File(cacheDir, ...)` in `ContentProvider.openFile()` allows `..` segments to read arbitrary app files -> Validate `file.canonicalPath.startsWith(baseDir.canonicalPath + File.separator)` before opening `ParcelFileDescriptor`.
* **[Exported `ContentProvider` Without Permission]**: Declaring a sensitive `ContentProvider` (e.g., temporary decrypted file provider) with `android:exported="true"` and no `android:permission` exposes `openFile()` to any app -> Set `android:exported="false"` and `android:grantUriPermissions="true"` for per-URI grants only.
