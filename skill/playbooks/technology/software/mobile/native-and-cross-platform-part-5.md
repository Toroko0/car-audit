---
id: technology/software/mobile/native-and-cross-platform-part-5
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-5", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Native And Cross Platform (Part 5)

*Covers: Additional edge cases overflowed from `native-and-cross-platform.md`.*

## Map
- Identify modules, entry points, and configuration relevant to native and cross platform (part 5).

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
- Setting LocationRequest QUALITY_HIGH_ACCURACY on API 31+ without ACCESS_FINE_LOCATION permission granted throws SecurityException at request time. Check ACCESS_FINE_LOCATION before requesting high accuracy location updates.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[LocationManager ResolvableApiException Unhandled]**: Requesting high-accuracy location updates fails silently if the user's location settings are turned off and the app doesn't catch ResolvableApiException -> Catch ResolvableApiException and call startResolutionForResult() to prompt the user to enable GPS.
- **[getLastKnownLocation Null]**: Fresh device returns null for last known location -> Handle null and request active location updates
- **[Looper MainThread]**: Calling Looper.prepare() on main thread crashes -> Check Looper.myLooper() == null before preparing a new looper
- **[LruCache Bitmap sizeOf Override]**: Creating `LruCache<String, Bitmap>` without overriding `sizeOf()` treats `maxSize` as item count instead of KB and triggers `OutOfMemoryError`; override `sizeOf()` to return `bitmap.allocationByteCount / 1024`.
- **[LruCache sizeOf Returning Zero or Negative]**: Overriding `LruCache.sizeOf(key, value)` (for example, returning `bitmap.allocationByteCount / 1024` for a small bitmap) such that `sizeOf()` returns `0` or a negative value throws `IllegalStateException` during `trimToSize()` or allows unbounded cache growth -> Ensure `sizeOf()` always returns `>= 1` (e.g., `maxOf(1, byteCount / 1024)`) and remains invariant for a given entry.
- **[Main Thread Storage I/O Stutter]**: - **Main Thread Storage I/O Stutter**: Querying `File.length()` or `File.exists()` on MediaStore URIs prior to `Dispatchers.IO` context switches blocks the UI thread -> Enforce `Dispatchers.IO` on all file existence and metadata queries.
- **[Google Play Filtering Out Front-Camera-Only Devices via FEATURE_CAMERA vs FEATURE_CAMERA_ANY]**: Declaring `<uses-feature android:name="android.hardware.camera" />` (without `any` or `required="false"`) implies a rear-facing camera and causes Google Play to block installation on Chromebooks or tablets that only have a front/external camera -> Declare `<uses-feature android:name="android.hardware.camera.any" android:required="false" />` and check `packageManager.hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY)` at runtime.
- **[AudioAttributes Usage Alarm System Ducking Conflict]**: Setting AudioAttributes.USAGE_ALARM without requesting AUDIOFOCUS_GAIN_TRANSIENT during active media playback -> Request transient audio focus explicitly to ensure critical alarm audio streams bypass system ducking policy and play at full volume.
- Synchronize `MediaDataSource.readAt()` and `close()` against concurrent native media threads, and release backing streams or buffers inside `close()`.
- Always call `mediaExtractor.release()` inside a `finally` block after `setDataSource()` and sample extraction complete.
- **[MediaExtractor Bounds]**: Selecting a track index >= getTrackCount() crashes -> Always validate track index against getTrackCount()
- Always null-check the `Bitmap?` returned by `MediaMetadataRetriever.getFrameAtTime()`, and pass `OPTION_CLOSEST` (or use `getScaledFrameAtTime()` on API 27+) when keyframe snapping is undesirable.
- Always call `MediaMetadataRetriever.release()` in a `finally` block (or use `.use {}` on API 29+ where `AutoCloseable` is implemented) after extracting metadata or frames.
- Track whether at least one sample was written via `MediaMuxer.writeSampleData()` before calling `MediaMuxer.stop()`, and always call `release()` in a `finally` block.
- Always null-check the `MediaPlayer?` returned by `MediaPlayer.create(context, resId)` before calling `start()` or `setOnCompletionListener()`.
- Read `mediaPlayer.duration` only after `OnPreparedListener.onPrepared()` fires, and guard `duration > 0` before computing seek-bar bounds or progress percentages.
- Use `OnPreparedListener` and `OnInfoListener` (`MEDIA_INFO_BUFFERING_START` and `MEDIA_INFO_BUFFERING_END`) rather than waiting for `OnBufferingUpdateListener` to reach `100` before hiding loading indicators.
- Register a `MediaPlayer.OnErrorListener` and return `true` when handling playback errors so `OnCompletionListener.onCompletion()` is not invoked on failure.
- Wait for `MediaPlayer.OnSeekCompleteListener.onSeekComplete()` before reading `mediaPlayer.currentPosition` or updating seek-bar UI after calling `seekTo()`.
- Guard `width > 0 && height > 0` inside `MediaPlayer.OnVideoSizeChangedListener.onVideoSizeChanged()` before computing aspect ratios.
- Use `MediaPlayer.prepareAsync()` with an `OnPreparedListener` instead of synchronous `prepare()` when preparing network streams or large media files on the main thread.
- Pass `MediaPlayer.SEEK_CLOSEST` to `mediaPlayer.seekTo(msec, MediaPlayer.SEEK_CLOSEST)` on API 26+ when frame-accurate seeking is required.
- Use `mediaPlayer.setAudioAttributes(AudioAttributes.Builder().setUsage(USAGE_MEDIA).setContentType(CONTENT_TYPE_MUSIC).build())` instead of deprecated `setAudioStreamType()`.
- Call `mediaPlayer.setAudioSessionId(id)` while the `MediaPlayer` is in the `Idle` state before calling `setDataSource()` or `prepare()`.
- Always pass `afd.fileDescriptor`, `afd.startOffset`, and `afd.length` to `MediaPlayer.setDataSource(fd, offset, length)` when playing an `AssetFileDescriptor`.
- Wrap `FileInputStream` in `.use {}` (or close it in `finally`) immediately after passing `fis.fd` to `MediaPlayer.setDataSource(fd)`.
- Call `mediaPlayer.reset()` before calling `setDataSource()` when reusing an already-initialized or completed `MediaPlayer` instance.
- Pass `MediaStore` or `FileProvider` content URIs (or a `FileDescriptor`) rather than raw file URIs to `MediaPlayer.setDataSource(context, uri)` on API 24+ and API 29+.
- Do not rely on `OnCompletionListener.onCompletion()` for loop counting or end-of-track callbacks when `mediaPlayer.isLooping = true` is enabled; seek or restart manually in `onCompletion()` if per-loop callbacks are needed.
- Ensure `nextMediaPlayer` has reached the `Prepared` state (via `prepare()` or `prepareAsync()`) before passing it to `mediaPlayer.setNextMediaPlayer(nextMediaPlayer)`.
- Apply `mediaPlayer.playbackParams = ...` only after `OnPreparedListener` fires (never before `prepare()` or `prepareAsync()` completes).
- Use `Modifier.keepScreenOn()` or `WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON` rather than relying on `MediaPlayer.setScreenOnWhilePlaying(true)` when rendering via `setSurface(Surface)`.
- Call `mediaPlayer.setSurface(null)` before calling `surface.release()` or releasing the underlying `SurfaceTexture`.
- Clamp both `leftVolume` and `rightVolume` to `0.0f..1.0f` before calling `mediaPlayer.setVolume(leftVolume, rightVolume)`.
- Query `CamcorderProfile.getAll()` or `EncoderProfiles` (API 31+) for supported device profiles rather than hardcoding `MediaRecorder` video or audio bitrates and resolutions.
- Register `mediaRecorder.setOnInfoListener` to handle `MEDIA_RECORDER_INFO_MAX_DURATION_REACHED` and `MEDIA_RECORDER_INFO_MAX_FILESIZE_REACHED` whenever calling `setMaxDuration()` or `setMaxFileSize()`.
- **[MediaRecorder prepare]**: Invalid file descriptor causes IOException -> Catch IOException and verify FD state before prepare()
- **[MediaRecorder Start IllegalStateException]**: Calling `MediaRecorder.start()` without successfully completing `prepare()` or handling a microphone preemption throws an `IllegalStateException` -> Wrap `prepare()` and `start()` in try-catch blocks and handle `IllegalStateException` by releasing and recreating the MediaRecorder.
- Wrap `MediaRecorder.stop()` in `try/catch (RuntimeException)` to delete the corrupt output file and call `reset()` and `release()` when recording is stopped immediately after `start()`.
- **[MediaRouter Callback Leak on Lifecycle Teardown]**: Calling `MediaRouter.getInstance(context).addCallback()` in `onStart()` without calling `removeCallback()` in `onStop()` keeps active route-discovery scanning running in the background and leaks `Activity`/`Fragment` references -> Pair every `addCallback()` in `onStart()` with `mediaRouter.removeCallback(callback)` in `onStop()`.
- **[Media Files Invisible in Gallery Without MediaScannerConnection.scanFile or MediaStore Insert]**: Writing media files to shared storage via raw `java.io.File` paths leaves them unindexed by `MediaStore` and invisible to Gallery/media apps -> Insert media directly via `ContentResolver.insert(MediaStore...)` (which indexes automatically), or call `MediaScannerConnection.scanFile()` when writing via raw file paths.
- **[MediaSession PlaybackState Actions Masking Failure]**: Setting PlaybackStateCompat.Builder.setActions() without masking supported transport control flags -> Explicitly specify supported media action bitmasks (ACTION_PLAY | ACTION_PAUSE | ACTION_SKIP_TO_NEXT) to prevent media button receiver crashes on unsupported actions.
- **[Media Playback]**: Failing to release internal WakeLocks when MediaSessionCompat stops playing -> Keeps the device CPU awake indefinitely causing severe battery drain; ensure proper teardown in onStop or onDestroy.
- **[`MediaStore` `DATA` column deprecation crash]**: - **`MediaStore` `DATA` column deprecation crash**: Reading `MediaColumns.DATA` (`_data`) on API 29+ returns null or unreadable paths under Scoped Storage and throws `FileNotFoundException`; build a `content://` URI with `ContentUris.withAppendedId()` and open via `contentResolver.openInputStream(uri)`.
- **[Modifier.Node]**: Failing to cancel jobs in onDetach -> Leaves ghost coroutines running when the node is removed from the tree; always override onDetach to release resources.
- **[Activity isInMultiWindowMode Configuration Change Assumptions]**: Assuming `Activity` width equals screen width or locking `screenOrientation` in split-screen/freeform mode (`isInMultiWindowMode == true`) causes clipped layouts and ignored orientation requests on foldables and tablets -> Use `WindowMetricsCalculator.computeCurrentWindowMetrics()` instead of `Display` metrics, and respond to `onMultiWindowModeChanged()` / `onConfigurationChanged()`.
- **[Native Hardware Codec Resource Leaks]**: - **Native Hardware Codec Resource Leaks**: Sequential `.release()` calls on Android `MediaExtractor`/`MediaMuxer` inside a `finally` block leak file descriptors if the first call throws -> Wrap each native `.release()` call in an independent `runCatching {}` block.
- **[Navigation Deep Link Argument Injection]**: Consuming deep link arguments in Jetpack Navigation without nullability validation or type sanitization leads to ClassCastException or Intent redirection vulnerabilities. -> Validate and sanitize all NavBackStackEntry arguments against expected schema models before UI binding.
- **[Navigation Intents]**: Constructing notifications using NavDeepLinkBuilder without explicitly setting the component name -> May allow malicious apps to intercept the broadcast on older APIs; always use setComponentName when targeting specific activities.

