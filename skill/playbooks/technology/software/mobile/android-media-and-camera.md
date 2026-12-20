---
id: technology/software/mobile/android-media-and-camera
pillar: technology
subdomain: mobile
tags: ["android", "media3", "camerax", "audio", "codec"]
file_types: ["*.kt", "*.java"]
---
# Domain Playbook: Android Media, Audio & Camera

*Covers: Media3/ExoPlayer, CameraX/Camera2, AudioTrack/AudioRecord, MediaCodec, MediaMuxer, and MediaPlayer.*

## Map
- Locate camera/media session lifecycles, codec buffers, audio focus requests, and player views.

## Simulate
- Trace app backgrounding, headphone disconnects, rotation, and rapid surface destruction.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unclosed `ImageProxy` | Missing `image.close()` | Camera pipeline stalls |
| Unreleased player/codec | Missing `release()` on stop | Hardware decoder exhaustion |

## Edge Cases
- Check `MediaPlayer`/`MediaRecorder` state transitions and `AudioFocusRequest` identity.

## Personas
- **Commuter**: Loses audio or hits frozen video when switching Bluetooth outputs.

## Line-Level & Implementation Checks
- Verify `try/finally` around `MediaExtractor`, `MediaMuxer`, `MediaDrm`, and `AudioTrack`.

## Verification Commands
```bash
./gradlew lintDebug testDebugUnitTest
```

## Learned Edge Cases
- Use `AudioManager.setCommunicationDevice(speakerDevice)` and `clearCommunicationDevice()` on API 31+ instead of the deprecated `isSpeakerphoneOn` property.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Clamp the volume index to `0..audioManager.getStreamMaxVolume(streamType)` (or `getStreamMinVolume(streamType)` on API 28+) before calling `AudioManager.setStreamVolume()`.
- Check that `AudioRecord.getMinBufferSize()` returns a value `> 0` before passing it to the `AudioRecord` constructor, handling `ERROR_BAD_VALUE` (`-2`) and `ERROR` (`-1`) gracefully.
- **[`AudioRecord` sample rate hardware crash]**: - **`AudioRecord` sample rate hardware crash**: Hardcoding `44100` Hz `CHANNEL_IN_STEREO` crashes with `IllegalArgumentException` on budget/Go/emulator devices that only support `16000` Hz mono; probe `AudioRecord.getMinBufferSize(...) > 0` and fall back to `16000` Hz `CHANNEL_IN_MONO`.
- **[`AudioTrack` / `ExoPlayer` hardware decoder limit ANR]**: - **`AudioTrack` / `ExoPlayer` hardware decoder limit ANR**: Spawning multiple simultaneous `ExoPlayer`/`AudioTrack` instances in feeds exhausts finite `MediaCodec` hardware decoders and freezes/crashes the app; cap active `ExoPlayer`s (1–2) and use `SoundPool` for short SFX.
- Configuring AudioTrack Builder setPerformanceMode to PERFORMANCE_MODE_LOW_LATENCY with non-native sample rates causes silent fallback to PERFORMANCE_MODE_NONE. Query AudioManager PROPERTY_OUTPUT_SAMPLE_RATE first.
- **[AudioTrack `THREAD_PRIORITY_AUDIO` Buffer Underflow]**: Running real-time `AudioTrack` synthesis or DSP on a standard `Thread` without `Process.setThreadPriority(Process.THREAD_PRIORITY_AUDIO)` causes clicks, pops, and buffer underflows during background GC or CPU contention -> Set `Process.setThreadPriority(Process.THREAD_PRIORITY_AUDIO)` at the start of the audio rendering thread.
- **[AudioTrack Write]**: Blocking write() on main thread causes ANR -> Use WRITE_NON_BLOCKING or execute in a dedicated audio background thread
- Run `AudioTrack.write()` in `WRITE_BLOCKING` mode on a dedicated background audio thread, and recreate the `AudioTrack` when `write()` returns `AudioTrack.ERROR_DEAD_OBJECT` (`-6`).
- **[Camera2 CaptureRequest Surface Allocation Release Race]**: Releasing a Surface attached to an active Camera2 CaptureRequest before calling CameraCaptureSession.stopRepeating() -> Abort repeating capture requests and wait for session onClosed callbacks before closing or tearing down target output surfaces.
- **[ImageReader Limits]**: Acquiring more images than maxImages throws -> Always call Image.close() before acquiring new frames
- Omitting CameraDevice close inside CameraDevice StateCallback onError leaves camera hardware locked until system reboot. Always call device close in onError before attempting reconnect routines.
- **[CameraX ImageAnalysis Executor Starvation]**: Executing heavy ML Kit processing on CameraX ImageAnalysis analyzer without dedicated background executor causes preview frame drops. -> Pass a dedicated single-thread Executor via ImageAnalysis.setAnalyzer(executor, analyzer).
- **[CameraX ImageCapture EXIF Orientation Loss]**: Saving ImageCapture output to File without preserving target rotation and sensor EXIF metadata causes rotated gallery images on specific OEM devices. -> Set targetRotation on ImageCapture use case matching window display rotation.
- **[ImageAnalysis Blocking]**: Blocking the analyzer thread drops frames completely -> Set STRATEGY_KEEP_ONLY_LATEST and process images quickly or offload
- **[CameraX ImageCapture OnImageCapturedCallback Buffer Deadlock on Unclosed ImageProxy]**: Processing an in-memory `ImageProxy` inside `ImageCapture.OnImageCapturedCallback.onCaptureSuccess(image)` without calling `image.close()` in a `finally` block exhausts the camera buffer pool, causing subsequent `takePicture()` calls to hang and freezing the preview -> Always read/decode the `ImageProxy` buffers inside `try { ... } finally { image.close() }` and never access `image` after `close()`.
- **[CameraX ImageAnalysis Pipeline Stall on Unclosed ImageProxy]**: Implementing `ImageAnalysis.Analyzer.analyze(imageProxy)` without guaranteeing `imageProxy.close()` in a `finally` block (or closing `imageProxy.image` directly instead of the `ImageProxy` wrapper) exhausts the internal CameraX buffer pool after a few frames, stalling the `ImageAnalysis` pipeline and freezing the camera preview (especially under `STRATEGY_KEEP_ONLY_LATEST` or `STRATEGY_BLOCK_PRODUCER`) -> Always wrap `ImageAnalysis.Analyzer` processing in a `try { ... } finally { imageProxy.close() }` block and never close the underlying `Media.Image` directly.
- **[CameraX Pre-Capture Flash Hardware Lock]**: - **CameraX Pre-Capture Flash Hardware Lock**: Unbinding `CameraProvider` or popping the camera screen while `ImageCapture` is mid-flash AE/AF pre-capture can hang the Camera HAL until reboot -> Await `OnImageSavedCallback` or `onError` before calling `unbindAll()` or navigating away.
- **[CameraX Config]**: Combining explicit target resolution with setTargetAspectRatio -> Triggers initialization exceptions on unsupported devices; use setTargetAspectRatio exclusively for consistent aspect ratios.
- **[targetResolution Deprecated]**: setTargetResolution is deprecated -> Use ResolutionSelector with ResolutionStrategy for reliable aspect ratios
- **[CameraX Unbind]**: Unbinding VideoCapture while recording creates corrupted MP4s -> Stop recording explicitly and await completion before unbindAll()
- **[CameraX VideoRecordEvent.Finalize Silent Error Without hasError() Check]**: Treating every `VideoRecordEvent.Finalize` event as a successful recording without checking `event.hasError()` reads an invalid `outputResults.outputUri` on `ERROR_INSUFFICIENT_STORAGE` or `ERROR_NO_VALID_DATA` -> Always check `if (!event.hasError())` before accessing `event.outputResults.outputUri`, and inspect `event.error` and `event.cause` on failure.
- **[ExoPlayer Behind Live Window Exception]**: Pausing a live HLS/DASH stream for too long causes ExoPlayer to throw `BehindLiveWindowException` when resumed -> Catch this error in `Player.Listener.onPlayerError` and automatically seek to the default position `player.seekToDefaultPosition()` and call `prepare()` again.
- **[ExoPlayer Cache Lock]**: Multiple players using the same cache instance throws exception -> Use SimpleCache as a singleton across the app lifecycle
- **[DrmSession Expiration]**: DRM keys expiring in background halt playback -> Implement DrmSessionManager fallback or renew keys proactively
- **[ExoPlayer `Player.Listener` Static Memory Leak]**: Registering an Activity/Fragment as a `Player.Listener` on a singleton `ExoPlayer` in `onStart()` without `removeListener()` in `onStop()` leaks destroyed UI hierarchies across rotations -> Always pair `addListener` in `onStart()` with `removeListener` in `onStop()`.
- **[ExoPlayer Leak]**: Leaving Player attached to PlayerView leaks Activity -> Call player.release() and playerView.setPlayer(null) in onDestroy
- **[ExoPlayer `WAKE_MODE_NETWORK` battery drain leak]**: - **ExoPlayer `WAKE_MODE_NETWORK` battery drain leak**: Enabling `player.setWakeMode(C.WAKE_MODE_NETWORK)` without calling `player.release()` on session end holds CPU and Wi-Fi `WakeLock`s indefinitely and blocks Doze mode; release the player when audio focus is lost or the session is destroyed.
- **[Hardware Camera Deprecated]**: Fails on modern HALs -> Migrate legacy Camera1 API to CameraX or Camera2
- Always null-check the result of `ImageReader.acquireLatestImage()` (and `acquireNextImage()`) and close the returned `Image` in a `finally` block (or `.use {}`).
- **[ImageWriter Format]**: Dequeued image format must match Surface format -> Verify ImageWriter format configuration matches target Surface
- **[ExoPlayer Audio Focus Transient Loss]**: Playing audio via ExoPlayer without configuring AudioAttributes and AudioFocusRequest causes media playback to continue over incoming phone calls or notifications. -> Configure ExoPlayer Builder with proper AudioAttributes and enable handleAudioBecomingNoisy.
- **[Media3 Audio Session Id Allocation Hazard]**: Improper handling of media3-audio-session-id-allocation configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for media3-audio-session-id-allocation.
- **[Media3 Exoplayer Cache Eviction Hazard]**: Improper handling of media3-exoplayer-cache-eviction configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for media3-exoplayer-cache-eviction.
- **[Media3 / ExoPlayer Wrong-Thread IllegalStateException]**: Calling `ExoPlayer` methods (`play()`, `pause()`, `prepare()`) from a background thread, network callback, or non-application `Looper` throws `IllegalStateException: Player is accessed on the wrong thread` -> Dispatch all `Player` interactions onto `Player.getApplicationLooper()` (typically `Dispatchers.Main` / `Looper.getMainLooper()`), or configure a dedicated `Looper` via `ExoPlayer.Builder(context).setLooper(...)`.
- **[MediaSession Callback]**: onAddMediaItems returning empty list halts playback -> Always map incoming MediaItems to local playable MediaItems
- **[Media3 MediaSessionService Resource Leak & Notification Failure Without super Calls]**: Overriding `onStartCommand()` or `onTaskRemoved()` in `MediaSessionService` without calling `super`, or failing to call `player.release()` and `mediaSession.release()` in `onDestroy()`, breaks Media3's foreground notification management and leaks native decoder resources -> Always call `super.onStartCommand()` / `super.onTaskRemoved()` and release both `player` and `mediaSession` in `onDestroy()` before `super.onDestroy()`.
- **[Media3 Playback Error Handling via Player.Listener.onPlayerError(PlaybackException)]**: Ignoring `Player.Listener.onPlayerError(PlaybackException)` leaves the player stuck in `STATE_IDLE` without surfacing network (`2000` series), cleartext (`ERROR_CODE_IO_CLEARTEXT_NOT_PERMITTED`), or decoder (`4000` series) failures -> Implement `onPlayerError(error: PlaybackException)` on `Player.Listener`, branch on `error.errorCode`, and log `error.getErrorCodeName()`.
- **[PlaybackParameters Speed]**: Speed > 2.0x causes audio track buffer underruns -> Pitch-correct and limit max playback speed based on device capability
- **[Media Playback]**: Customizing `DefaultRenderersFactory` with strict extension renderer requirements -> Causes playback failure when hardware decoders are unavailable; configure `EXTENSION_RENDERER_MODE_ON` gracefully.
- **[Media3 MediaSessionService Notification ID Reuse Collision]**: Re-using hardcoded integer notification IDs across distinct MediaSessionService instances -> Assign unique notification ID constants to each MediaNotificationProvider implementation to prevent playback notification dismissal conflicts.
- **[ExoPlayer SurfaceHolder Release Leak]**: Attaching PlayerView to SurfaceHolder without explicitly clearing player reference on surfaceDestroyed causes persistent window and renderer leaks. -> Call player.clearVideoSurfaceView() inside SurfaceHolder.Callback.surfaceDestroyed.
- **[Media3 TrackSelection]**: Mutating TrackSelectionParameters object has no effect -> Reassign to Player via setTrackSelectionParameters
- **[MediaCodec Async Mode Input Buffer Overflow]**: Enqueueing input buffers inside MediaCodec.Callback.onInputBufferAvailable without tracking available output buffers or handling codec error callbacks -> Check codec error state in onError and apply backpressure throttling to prevent hardware codec buffer queue exhaustion and native codec crashes.
- Passing an invalid or destroyed Surface handle to MediaCodec configure throws IllegalArgumentException. Verify Surface isValid before invoking MediaCodec configure for hardware decoding.
- **[MediaCodec Timeout]**: Buffer not always immediately available -> Handle INFO_TRY_AGAIN_LATER and do not crash on timeout
- Pass `MediaCodec.BUFFER_FLAG_END_OF_STREAM` on the final `queueInputBuffer()` call and continue draining `dequeueOutputBuffer()` until an output buffer with `BUFFER_FLAG_END_OF_STREAM` is received.
- Always call `mediaCodec.stop()` and `mediaCodec.release()` inside a `finally` block so hardware codec instances are returned to the system pool.
- **[`MediaCodec` stale `Surface` native crash]**: - **`MediaCodec` stale `Surface` native crash**: Destroying a `SurfaceView`/`SurfaceTexture` while `ExoPlayer` or `MediaCodec` is actively decoding frames to it causes a native `SIGSEGV` or `IllegalStateException`; call `player.clearVideoSurface()` in `surfaceDestroyed()` or `onDestroyView()`.
- Always call `mediaDrm.close()` (API 28+) or `mediaDrm.release()` (API 18–27) in a `finally` block (or `.use {}` on API 28+) when DRM playback ends.

