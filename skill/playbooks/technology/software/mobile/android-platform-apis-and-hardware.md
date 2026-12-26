---
id: technology/software/mobile/android-platform-apis-and-hardware
pillar: technology
subdomain: mobile
tags: ["android", "bluetooth", "nfc", "sensors", "location"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Android Platform APIs & Hardware

*Covers: Bluetooth/BLE, NFC, Sensors, Location, Telephony, USB, Wi-Fi, AppWidgets, and system services.*

## Map
- Map hardware/system service listeners, manifest permissions, and `PendingIntent`/widget updates.

## Simulate
- Simulate API 31+/34+ permission revocation, reboot resets, and background throttling.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unregistered callback | Missing unregister in lifecycle | Battery drain / Binder limit |
| Missing API 31+ permission | Legacy Bluetooth/Location call | `SecurityException` crash |

## Edge Cases
- Check `PackageManager` `<queries>` visibility and `RemoteViews` bitmap size caps.

## Personas
- **Privacy-Conscious User**: Grants approximate or one-time permissions and revokes them later.

## Line-Level & Implementation Checks
- Verify `gatt.close()`, `disableForegroundDispatch()`, and `removeLocationUpdates()` calls.

## Verification Commands
```bash
./gradlew lintDebug testDebugUnitTest
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Keystore Hardware**: Enforcing `setIsStrongBoxBacked(true)` without catching `StrongBoxUnavailableException` -> Crashes key generation on devices lacking dedicated Secure Elements; catch exception and fall back to standard TEE.
- **JVM target / source compatibility mismatch**: Setting mismatched `sourceCompatibility` and `kotlinOptions.jvmTarget` causes `IncompatibleClassChangeError` or CI failures across JDKs; declare `kotlin { jvmToolchain(17) }` as a single source of truth.
- **Bitmap Recycle Crash**: Drawing a recycled bitmap crashes the Canvas -> Ensure bitmap.isRecycled() is checked or let GC handle native allocation (API 26+)
- **ExifInterface saveAttributes on InputStream Throws IOException**: Constructing `ExifInterface(inputStream)` and calling `saveAttributes()` throws `IOException` because `InputStream`-backed instances are read-only -> Open a seekable `ParcelFileDescriptor` (`"rw"`) or local `File` path when modifying EXIF tags, and use `ExifInterface(inputStream)` only for read-only metadata extraction.
- **Background Location**: Requesting updates from background requires new permission -> Request ACCESS_BACKGROUND_LOCATION on API 29+
- **NDK AAudio/Oboe Device Switch Disconnect**: Switching headphones/Bluetooth disconnects the active `AAudio`/`Oboe` stream and leaves audio silent; implement `AudioStreamErrorCallback::onErrorAfterClose` to close and reopen the stream on `ErrorDisconnected`.
- **KMP Main Dispatcher `runBlocking` deadlock**: Calling `runBlocking` on the Main/UI thread while waiting for a shared KMP coroutine that dispatches to `Dispatchers.Main` causes an unrecoverable ANR/freeze; expose `suspend` functions or `Flow`s and collect asynchronously.
- **GlanceAppWidget provideGlance Timeout**: Performing slow network/DB I/O directly inside `GlanceAppWidget.provideGlance()` hits `TimeoutCancellationException` and leaves the widget blank; prefetch into `Room` via `CoroutineWorker` and call `provideContent {}` with cached state.
- **setLevel Max**: Level ranges from 0 to 10000 -> Map progress percentages (0-100) to level range (0-10000)
- **hasStableIds Optimization**: Default false forces full rebind -> Return true and provide unique IDs to optimize ListView updates
- **putSerializable Performance**: Java Serialization is slow and bloated -> Implement Parcelable or use Kotlin @Parcelize for bundle data
- **WindowInsetsController EdgeToEdge Conflict**: Manually hiding system bars via WindowInsetsControllerCompat.hide(WindowInsetsCompat.Type.systemBars()) can conflict with Jetpack's enableEdgeToEdge(), causing the bars to briefly flash or remain visible -> Remove enableEdgeToEdge() on screens that enforce strict immersive fullscreen modes.
