---
id: technology/software/mobile/native-and-cross-platform-part-6
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-6", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Native And Cross Platform (Part 6)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 6).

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
- **[Navigation popUpToInclusive Null Target]**: Specifying popUpTo destination ID in NavOptions that does not exist in current graph navigation hierarchy throws IllegalArgumentException. -> Verify destination ID exists in NavGraph XML before referencing in popUpTo builder.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[setCheckedItem Uncheck]**: Only one item can be checked in a group -> Group items in menu XML with checkableBehavior='single'
- **[NDK AAudio/Oboe Device Switch Disconnect]**: Switching headphones/Bluetooth disconnects the active `AAudio`/`Oboe` stream and leaves audio silent; implement `AudioStreamErrorCallback::onErrorAfterClose` to close and reopen the stream on `ErrorDisconnected`.
- **[Uri.parse Safety]**: Bad format string parses incorrectly or crashes -> Use Uri.Builder for constructed URLs instead of string concatenation
- **[`NetworkCallback` UID limit exhaustion crash]**: - **`NetworkCallback` UID limit exhaustion crash**: Calling `registerNetworkCallback()` without symmetric `unregisterNetworkCallback()` leaks callbacks past Android's 100-per-UID limit and throws `TooManyRequestsException`; pair registration symmetrically or share a single app-wide `callbackFlow`.
- **[hasTransport Validation]**: hasCapability does not check the physical medium -> Use hasTransport(TRANSPORT_WIFI) to verify WiFi connections
- Calling NfcAdapter disableReaderMode in Activity onPause without checking isFinishing or null activity state causes IllegalStateException. Wrap disableReaderMode in safety checks during Activity lifecycle teardown.
- Registering NfcAdapter enableReaderMode for custom ISO-DEP smartcards without FLAG_READER_SKIP_NDEF_CHECK allows system NDEF parser to interrupt active APDU exchanges. Include FLAG_READER_SKIP_NDEF_CHECK in reader mode flags bitmask.
- **[IsoDep transceive]**: Sending APDUs larger than getMaxTransceiveLength() fails -> Segment data and use APDU chaining
- **[getPaint Dither]**: Scaling 9-patches without dither causes banding -> Enable dither on the NinePatchDrawable's paint
- **[OnBackInvokedCallback Suppresses Legacy onBackPressed]**: Enabling `android:enableOnBackInvokedCallback="true"` on Android 13+ (API 33) or registering an `OnBackInvokedCallback` on `OnBackInvokedDispatcher` while still relying on `Activity.onBackPressed()` or `KeyEvent.KEYCODE_BACK` causes legacy back-handling logic (such as unsaved-draft dialogs or WebView history navigation) to be bypassed -> Migrate back-navigation handlers to `OnBackPressedCallback` (AndroidX `OnBackPressedDispatcher`) or `OnBackInvokedCallback`, and unregister callbacks when no longer active.
- **[Build.SERIAL Deprecated]**: Always returns 'UNKNOWN' on API 26+ -> Migrate to Build.getSerial() and request READ_PHONE_STATE
- **[FileObserver GC]**: FileObserver stops firing if garbage collected -> Keep a strong reference to FileObserver while actively watching
- **[MemoryFile close]**: Missing close() exhausts ashmem descriptors -> Ensure MemoryFile is closed in a finally block
- **[OverScroller Missing postInvalidateOnAnimation]**: Calling `OverScroller.fling()` or `startScroll()` without calling `postInvalidateOnAnimation()` inside `View.computeScroll()` while `computeScrollOffset()` returns `true` stalls the fling/scroll animation after the first frame -> In `computeScroll()`, check `if (scroller.computeScrollOffset())`, apply `scrollTo()`/`offset`, and call `postInvalidateOnAnimation()` until the animation finishes.
- **[PackageInstaller.Session Open Stream Commit Failure and Orphaned Sessions]**: Calling `PackageInstaller.Session.commit()` while write streams (`openWrite`) are still open throws an exception, while failing without calling `session.abandon()` leaves orphaned staging sessions consuming storage -> Close all `OutputStream`s before `session.commit()`, call `session.abandon()` in `catch`, and `session.close()` in `finally`.
- **[`PackageInstaller` session exhaustion leak]**: - **`PackageInstaller` session exhaustion leak**: Creating `PackageInstaller.createSession()` without calling `session.abandon()` on download/I/O failure or cancellation exhausts the ~50-session-per-UID limit and blocks future updates; always call `session.abandon()` in `finally` if uncommitted.
- **[getPackagesForUid Null]**: Returns null if no packages found for UID -> Check for null to prevent NPE during IPC validation
- **[queryIntentActivities API 30]**: Package visibility blocks resolution -> Add <queries> block to AndroidManifest.xml for specific target intents
- **[resolveActivity Null]**: Returns null if no app handles intent -> Validate intent resolution before calling startActivity to avoid ActivityNotFoundException
- **[instantiateItem Return]**: Must return the created object -> Ensure instantiateItem returns the inflated View or Fragment, not null
- **[RemoteMediator End]**: Returning false on empty network result causes infinite loops -> Set endOfPaginationReached = true if returned list is empty
- **[Paging3 Placeholder Layout Jump]**: Enabling Paging3 placeholders without configuring fixed item heights in adapter views causes severe vertical scroll jumping and jerky list rendering. -> Provide valid PagedList.Config with fixed page size and item height estimates when enabling placeholders.
- **[Paging3 RemoteMediator Infinite Refresh]**: Returning MediatorResult.Success(endOfPaginationReached = false) incorrectly on empty remote responses causes Paging3 to trigger endless refresh loops. -> Return endOfPaginationReached = true when remote query yields zero results.
- **[PagingDataAdapter LoadStateListener Leak]**: Calling `pagingAdapter.addLoadStateListener()` in `Fragment.onViewCreated()` without calling `removeLoadStateListener()` in `onDestroyView()` leaks the listener and causes stale view-binding access if the adapter outlives the view -> Store the listener reference and call `pagingAdapter.removeLoadStateListener(listener)` in `onDestroyView()`, or collect `pagingAdapter.loadStateFlow` inside `viewLifecycleOwner.lifecycleScope` with `repeatOnLifecycle`.
- **[setAntiAlias Performance]**: Anti-aliasing large paths drops frames -> Disable anti-aliasing for complex, fast-moving custom views
- **[Parcelable CREATOR]**: Missing CREATOR static field crashes IPC -> Ensure class implements Parcelable and has a public static CREATOR field
- **[ParcelFileDescriptor.open Missing close Leak]**: Opening a `ParcelFileDescriptor` via `ParcelFileDescriptor.open()` or `ContentResolver.openFileDescriptor()` without closing it in a `use {}` or `finally` block leaks native file descriptors until GC finalization, risking `Too many open files` (`EMFILE`) -> Always wrap `ParcelFileDescriptor` in `.use { pfd -> ... }` and close any derived `FileInputStream`/`FileOutputStream`.
- **[Path NaN]**: Passing NaN/Infinity to Path methods corrupts internal state -> Validate float coordinates before adding to Path
- **[Path op Failure]**: Boolean operations on highly complex paths fail on older APIs -> Simplify paths before calling op()
- **[Path.rewind vs Path.reset Allocation in onDraw]**: Calling `Path.reset()` (or allocating a new `Path()`) inside `View.onDraw()` discards internal path buffers and forces native reallocations on every frame -> Reuse a pre-allocated `Path` instance and call `Path.rewind()` instead of `reset()` when the number of path verbs/points stays similar across frames.
- Calling PdfDocument startPage prior to closing active page with finishPage throws IllegalStateException. Ensure startPage and finishPage invocation pairs are strictly sequential and wrapped in try-finally blocks.
- **[PdfRenderer Single-Open-Page Constraint]**: Calling `PdfRenderer.openPage()` while a previously opened `PdfRenderer.Page` has not been closed (for example, during concurrent RecyclerView/LazyColumn pre-fetching) throws `IllegalStateException` -> Serialize `PdfRenderer.openPage()` access on a single-threaded dispatcher and always `close()` the current `PdfRenderer.Page` in a `use {}` or `finally` block before opening the next page.
- **[PictureInPictureParams setAutoEnterEnabled Without Seamless Resize]**: Enabling `PictureInPictureParams.Builder.setAutoEnterEnabled(true)` on Android 12+ (API 31+) without updating `setSourceRectHint()` when the video player layout changes or without disabling it when playback pauses causes jarring PiP transitions or unwanted PiP entry -> Keep `setAutoEnterEnabled(isPlaying)` synchronized with playback state via `setPictureInPictureParams()`, and update `setSourceRectHint()` on layout changes.
- **[Play Console native crash symbol blindness]**: - **Play Console native crash symbol blindness**: Building native C/C++ `.so` code without `ndk.debugSymbolLevel = "FULL"` in `buildTypes.release` hides file/line info behind raw hex addresses in Play Console; set `ndk.debugSymbolLevel = "FULL"` to bundle `.sym` files.
- **[Play Console `versionCode` integer overflow]**: - **Play Console `versionCode` integer overflow**: Encoding `YYYYMMDDHH` or ABI prefixes into `versionCode` can exceed the signed 32-bit `2147483647` limit and fail Play Console uploads; keep `versionCode` under 2.1 billion (e.g., `YYMMDDHH` or CI build number).
- **[Play Store 64-bit `abiFilters` rejection]**: - **Play Store 64-bit `abiFilters` rejection**: Hardcoding `abiFilters "armeabi-v7a"` without `"arm64-v8a"` triggers automated Google Play 64-bit compliance rejection; include `"arm64-v8a"` in `abiFilters` and verify all 3rd-party native SDKs provide 64-bit binaries.
- **[PopupWindow showAsDropDown Before Layout Token]**: Calling `PopupWindow.showAsDropDown()` or `showAtLocation()` during `onCreate()`/`onResume()` before the anchor `View` has a valid window token throws `WindowManager.BadTokenException`, and omitting `dismiss()` on teardown leaks the window -> Post `showAsDropDown()` via `anchor.post { if (anchor.isAttachedToWindow) ... }` and call `popupWindow.dismiss()` in `onDestroyView()`/`onStop()`.
- **[UI Transitions]**: Calling postponeEnterTransition without a timeout safety call to startPostponedEnterTransition -> Permanently freezes Activity rendering if image loading fails; set a max postponed delay.
- **[PowerManager ThermalStatusListener Leak]**: Registering `PowerManager.addThermalStatusListener` without an `Executor` dispatches on the main thread, and omitting `removeThermalStatusListener` leaks `Activity`/`Service`; pass a background `Executor` and unregister in `onStop`/`onDestroy`.
- **[PreferenceActivity Deprecated]**: Unstyled and inflexible -> Migrate to AndroidX PreferenceFragmentCompat
- **[PreferenceFragmentCompat Main-Thread Disk Read]**: Calling `PreferenceManager.getDefaultSharedPreferences()` or `setPreferencesFromResource()` synchronously on the main thread during cold start triggers `StrictMode` disk-read violations and frame drops -> Pre-warm `SharedPreferences` on a background I/O dispatcher or migrate settings to `DataStore`, and avoid synchronous `SharedPreferences` reads in `Application.onCreate()`.
- **[Presentation Dialog Leak on External Display Removal]**: Showing a `Presentation` on a secondary display obtained via `DisplayManager.getDisplays(DisplayManager.DISPLAY_CATEGORY_PRESENTATION)` without dismissing it in `onDisplayRemoved()` or `onStop()` leaks the `Presentation` window when the HDMI/Cast display disconnects -> Register a `DisplayManager.DisplayListener` and call `presentation.dismiss()` in `onDisplayRemoved()` and `onStop()`.
- **[PrintManager Requires Activity Context]**: Calling `PrintManager.print()` using an `Application` or `Service` `Context` instead of an `Activity` `Context` fails to attach the system print-preview dialog, throwing `IllegalStateException` or `WindowManager.BadTokenException` -> Obtain `PrintManager` from the foreground `Activity` (`activity.getSystemService(PrintManager.class)`) and guard against `isFinishing()` / `isDestroyed()` before invoking `print()`.
- **[Private Space / multi-profile hardcoded path crash]**: - **Private Space / multi-profile hardcoded path crash**: Hardcoding `/data/data/...` or `/data/user/0/...` fails with `FileNotFoundException`/`PermissionDenied` in Android 15 Private Space or Work Profiles (`user/10`); always resolve paths via `context.filesDir` / `context.cacheDir`.
- **[findViewByPosition Null]**: Returns null for offscreen items -> Do not use findViewByPosition for data updates; update the adapter data model instead
- **[RecyclerView Inconsistency Detected Crash]**: Modifying the backing list of a `RecyclerView.Adapter` from a background thread while the UI is scrolling throws `InconsistencyDetectedException` -> Always apply list updates using `DiffUtil` on the main thread via `submitList()` in a `ListAdapter`.
- **[RecyclerView endAnimations]**: Active animations leak detached views -> Call recyclerView.getItemAnimator().endAnimations() in onDestroyView
- **[notifyDataSetChanged Jank]**: Full invalidation breaks item animations and causes jank -> Use DiffUtil for granular updates
- **[RecyclerView setHasFixedSize With wrap_content]**: Calling `recyclerView.setHasFixedSize(true)` when the `RecyclerView` uses `wrap_content` or changes its own dimensions on adapter updates skips `requestLayout()`, causing clipped or stale container bounds -> Only call `setHasFixedSize(true)` when the `RecyclerView` size is independent of adapter item count/content.

