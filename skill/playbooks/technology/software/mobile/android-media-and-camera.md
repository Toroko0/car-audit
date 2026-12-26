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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Main Thread Storage I/O Stutter**: Querying `File.length()` or `File.exists()` on MediaStore URIs prior to `Dispatchers.IO` context switches blocks the UI thread -> Enforce `Dispatchers.IO` on all file existence and metadata queries.
- **ExoPlayer `Player.Listener` Static Memory Leak**: Registering an Activity/Fragment as a `Player.Listener` on a singleton `ExoPlayer` in `onStart()` without `removeListener()` in `onStop()` leaks destroyed UI hierarchies across rotations -> Always pair `addListener` in `onStart()` with `removeListener` in `onStop()`.
- **`MediaStore` `DATA` column deprecation crash**: Reading `MediaColumns.DATA` (`_data`) on API 29+ returns null or unreadable paths under Scoped Storage and throws `FileNotFoundException`; build a `content://` URI with `ContentUris.withAppendedId()` and open via `contentResolver.openInputStream(uri)`.
- Pass `MediaStore` or `FileProvider` content URIs (or a `FileDescriptor`) rather than raw file URIs to `MediaPlayer.setDataSource(context, uri)` on API 24+ and API 29+.
- **Media Playback**: Customizing `DefaultRenderersFactory` with strict extension renderer requirements -> Causes playback failure when hardware decoders are unavailable; configure `EXTENSION_RENDERER_MODE_ON` gracefully.
- **SoundPool Play Before Load Complete**: Calling `soundPool.play(soundId, ...)` immediately after `soundPool.load()` before async decoding completes silently drops the sound; attach `setOnLoadCompleteListener` and call `play()` only after the callback fires.
- Wrap `MediaRecorder.stop()` in `try/catch (RuntimeException)` to delete the corrupt output file and call `reset()` and `release()` when recording is stopped immediately after `start()`.
- **CameraX Pre-Capture Flash Hardware Lock**: Unbinding `CameraProvider` or popping the camera screen while `ImageCapture` is mid-flash AE/AF pre-capture can hang the Camera HAL until reboot -> Await `OnImageSavedCallback` or `onError` before calling `unbindAll()` or navigating away.
- Clamp the volume index to `0..audioManager.getStreamMaxVolume(streamType)` (or `getStreamMinVolume(streamType)` on API 28+) before calling `AudioManager.setStreamVolume()`.
- Wrap `FileInputStream` in `.use {}` (or close it in `finally`) immediately after passing `fis.fd` to `MediaPlayer.setDataSource(fd)`.
- Query `CamcorderProfile.getAll()` or `EncoderProfiles` (API 31+) for supported device profiles rather than hardcoding `MediaRecorder` video or audio bitrates and resolutions.
- **MediaStore pending flag & write transactionality**: Writing media to Android `MediaStore` without setting `IS_PENDING = 1` during stream copy and deleting orphan URIs on error leaks corrupted 0-byte files into the user gallery.
