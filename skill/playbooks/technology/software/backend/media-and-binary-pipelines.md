---
id: technology/software/backend/media-and-binary-pipelines
pillar: technology
subdomain: software
tags: [ffmpeg, media, transcoding, binary-pipelines, subprocess]
file_types: ["*.py", "*.sh", "*.go", "*.rs", "*.ts", "*.js", "*.c", "*.cpp"]
---
# Domain Playbook: Media & Binary Pipelines

*Covers: FFmpeg/GStreamer transcoding, image/audio/video processing, binary/subprocess wrappers, streaming chunking, codec/container validation, and temp-disk cleanup.*

## Map
- **Input & Container Boundary**: Magic-byte verification, `ffprobe` stream metadata inspection, resolution/duration/bitrate caps, and untrusted-file sandboxing.
- **Transcode & Subprocess Graph**: CLI/wrapper invocation (`ffmpeg`, `imagemagick`, `sox`), pipe/stdio buffering, GPU/CPU thread budgets, and timeout limits.
- **Storage & Temp Lifecycle**: Scratch directory isolation, atomic output promotion, and guaranteed cleanup on failure/cancellation.
- **Output & Delivery**: Seekable moov-atom placement (`+faststart`), HLS/DASH segment alignment, checksums, and EXIF/metadata stripping.

## Simulate
- **Malformed & Polyglot Media Probe**: Feed a 0-byte file, truncated MP4, SVG-with-script disguised as `.png`, and a 10,000x10,000 pixel decompression bomb; pipeline must reject via magic bytes / `ffprobe` limits before decoding full frames into RAM.
- **Subprocess Timeout & Pipe Deadlock**: Transcode a corrupted/looping stream with `stderr` verbose logging; verify wrapper drains `stderr` asynchronously (avoiding 64KB OS pipe deadlock) and kills the process tree (`SIGKILL` group) on timeout.
- **Disk & Temp Exhaustion Trace**: Cancel or fail 50 consecutive 500MB transcode jobs mid-flight; confirm `finally` / `defer` removes `.tmp` scratch directories so `/tmp` does not fill to 100%.
- **Stream Codec & VFR Drift Check**: Process a variable-frame-rate (VFR) mobile video and an audio-only `.mp4`; verify audio/video sync (`-vsync` / explicit PTS) and graceful handling when expected audio or video track is absent.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| `shell=True` with user filenames | Filename contains `;`, `$()`, or spaces | Command injection or broken transcode on spaces/quotes |
| Synchronous `stdout`/`stderr` read | `ffmpeg` fills 64KB `stderr` pipe buffer | Child process and parent wrapper deadlock indefinitely |
| Trusting file extension over magic bytes | `.jpg` is actually an HTML/SVG or 4K video | Decoder crash, SSRF/XSS in image proxy, or OOM |
| Unbounded pixel/duration decode | 50MP decompression bomb or 10-hour upload | Worker OOM-killed mid-batch, taking down co-located jobs |
| Orphaned `/tmp` scratch files | Job times out or raises exception mid-encode | Node disk hits 100%, failing all subsequent pods/workers |
| Missing `+faststart` on MP4 | `moov` atom stays at end of file | Browser players must download entire video before playback starts |

## Edge Cases
- **Odd dimensions on YUV420p**: `libx264` with `yuv420p` fails on odd width/height (`1081x720`); scale filters must round to even (`trunc(iw/2)*2`).
- **EXIF orientation & GPS PII**: Raw phone photos/videos carry rotation tags and GPS coordinates; strip privacy metadata after baking orientation into pixels.
- **Zombie child processes**: Killing parent Python/Node worker leaves orphaned `ffmpeg` consuming 100% CPU unless spawned in its own process group (`start_new_session=True`).
- **Symlink & path traversal in archive/playlist**: `.m3u8` / `.concat` playlists referencing `/etc/passwd` or `169.254.169.254` trigger arbitrary file read/SSRF (`-safe 1` required).

## Personas
- **Decompression Bomb Uploader**: Sends a 200KB PNG/ZIP that expands to 8GB of raw RGBA bitmap in memory.
- **Pipe-Buffer Deadlocker**: Triggers verbose FFmpeg warnings on a 10-minute clip to fill the OS pipe and hang `subprocess.Popen.wait()`.
- **Filename Injection Attacker**: Uploads `clip$(id).mp4` or `a;rm -rf /;.wav` to break unquoted shell wrappers.
- **Disk-Full Survivor**: Kills workers mid-transcode to expose leaked multi-gigabyte temp files in `/tmp`.

## Line-Level & Implementation Checks
- **No `shell=True` & explicit argument lists**: Verify `subprocess.run(["ffmpeg", ...], shell=False, timeout=...)` / `execFile` passes an argument array with `--` or explicit `-i` path separation, never string-interpolated shell commands.
- **Process-group cleanup & temp `finally`**: Confirm temp dirs use `tempfile.TemporaryDirectory()` (or `try...finally` `rm -rf`) and timeouts kill the entire process group (`os.killpg` / `SIGTERM` -> `SIGKILL`).
- **Safe `ffprobe` / pixel caps before decode**: Check wrappers enforce `-max_muxing_queue_size`, pixel/duration bounds (`PIL.Image.MAX_IMAGE_PIXELS`), and `ffprobe` stream validation before full transcode.
- **Playlist/concat `-safe 1` & protocol allowlist**: Verify FFmpeg concat/HLS inputs set `-safe 1` and `-protocol_whitelist file,pipe` (blocking `http`/`concat` SSRF).

## Verification Commands
- `pytest -q tests/media/` / `npm test` — runs magic-byte rejection, temp-cleanup-on-failure, and timeout-kill tests.
- `shellcheck scripts/*.sh` / `ruff check .` — catches unquoted shell variables, `shell=True` calls, and unclosed file handles.
- `ffprobe -v error -show_format -show_streams output.mp4` — verifies valid container, codec, and stream metadata on sample outputs.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Non-Integer Audio Resampling Triggers High-Frequency Aliasing Artifacts**: Audio transcoding pipelines resampling between non-integer sample rates must configure polyphase anti-aliasing low-pass filters to prevent high-frequency spectral foldover distortion in downsampled audio outputs.
- **Bound Headless Browser Instances for Concurrent Exports**: Reuse a bounded pool of headless browser processes for concurrent PDF exports instead of spawning one per request; cap pages, set per-page timeouts, and recycle workers.
- **FFmpeg Process Pipe Buffer Buffer Overflow Deadlock**: Executing child FFmpeg transcoding processes without consuming stdout and stderr streams concurrently blocks the OS pipe buffer and hangs the process. Drain process stdout and stderr asynchronously via worker streams.
- **Audio Resampling Sample Rate Converter Aliasing Distortion**: Downsampling high-frequency audio files without applying anti-aliasing low-pass filters introduces audible high-frequency noise artifacts. Apply explicit anti-aliasing low-pass filters during audio resampling.
- **Image Color Profile ICC Conversion Gamut Shift**: Stripping embedded ICC color profiles without converting pixel data to standard sRGB color space produces muted, desaturated images on web browsers. Convert embedded CMYK color profiles to sRGB prior to metadata stripping.
- **Image Decompression Pixel Bomb Heap Memory Exhaustion**: Allocating image buffers based solely on compressed file size allows small pixel bombs to crash workers during decoding. Validate image dimensions using header metadata limits before full frame decoding.
- **User Upload Image EXIF GPS Location Metadata Leak**: Serving user-uploaded images without stripping EXIF metadata leaks sensitive GPS coordinates and camera hardware identifiers to public callers. Strip all EXIF and metadata headers during image post-processing.
- **Subprocess FFmpeg Stdout Pipe Deadlock Buffer Overflow**: Reading stdout and stderr sequentially from sub-process FFmpeg wrappers causes process deadlocks when stderr buffer fills the 64KB OS pipe capacity. Read stdout and stderr asynchronously using concurrent streams.
- **FFmpeg Subprocess Stderr Pipe Deadlock**: Executing FFmpeg subprocesses without draining stderr stream buffer causes pipeline deadlocks when buffer fills -> Drain stderr asynchronously or redirect log output to temporary files.
- **FFmpeg Temporary Scratch Directory Disk Leak**: Storing intermediate FFmpeg video transcode chunks in shared temp directories without automated cleanup in failure handlers fills disk volumes. Wrap intermediate file generation in isolated temp contexts with guaranteed deletion.
- **FFMPEG Hang on Corrupt Video**: Wrap external media processing calls with a hard timeout and SIGKILL. Corrupt files can cause infinite hangs.
- Releasing GStreamer pipelines without setting pipeline state to GST_STATE_NULL leaves native C memory buffers uncollected. Set pipeline state to NULL explicitly before releasing pipeline references.
- Concatenating HLS video segments without resetting Presentation Time Stamps causes media player playback freezes across segment boundaries. Insert EXT-X-DISCONTINUITY tags in HLS playlists when PTS resets occur.
- Stripping EXIF metadata during image resizing without auto orienting pixels causes rotated output images -> Apply auto orient transformation before stripping metadata from uploaded images.
- Limit maximum image resolution before buffering image processing. Prevent memory exhaustion from decompression bombs.
- Validating uploaded media files by checking filename extension or Content-Type headers allows disguised executable payloads to bypass file filters. Validate magic byte signatures against expected file format standards.
- Encoding MP4 video files without placing the index moov atom at the start of the file forces video players to download the entire file before playback starts. Pass -movflags +faststart to FFmpeg during MP4 encoding.
- Processing multi-page PDF documents containing recursive object references or massive stream decompression bombs hangs PDF rendering workers. Enforce maximum page limits and timeout bounds during PDF document parsing.
- Invoking media CLI tools using shell string interpolation allows arbitrary command execution via filenames containing shell metacharacters. Pass arguments as strict string arrays to subprocess execution APIs.
- Serving SVG files directly from the primary web domain without sanitizing inline script tags enables Cross-Site Scripting. Sanitize SVG files or serve user uploads from an isolated sandbox domain.
- Writing intermediate binary transcode files to disk without try finally cleanup leaks disk space on worker crashes -> Scope temporary media files inside try finally blocks or auto cleaning directories.
- Transcoding Variable Frame Rate videos without explicit timestamp synchronization drifts audio out of sync with video. Pass -vsync cfr or explicit Presentation Time Stamp filters during transcoding.
- Processing WAV audio files exceeding 4GB without RF64 header extensions overflows 32-bit chunk size headers and corrupts audio parsers. Validate file size against RIFF header chunk size before streaming audio buffers.
- Configure object storage lifecycle rules to automatically abort and clean up incomplete multipart uploads to save costs.
- Set strict, short expiration times (e.g., 15 minutes) on pre-signed object storage URLs used for downloads or uploads.
- Sanitize user-uploaded SVG content and serve it from an isolated origin or as an attachment; inline SVG scripts served from the application origin can execute with the site's privileges.
- Resumable binary upload pipelines must calculate and verify cryptographic MD5 or SHA-256 checksums per chunk prior to assembly to prevent silent byte corruption or out-of-order slice stitching.
- Strip EXIF and XMP metadata (specifically GPS coordinates and device serial numbers) from user-uploaded images before serving them publicly to protect users from stalking and doxing.
- Media processing wrappers must pass command arguments as explicit vector arrays with shell execution disabled and use positional argument separators to prevent shell metacharacters in untrusted filenames from executing arbitrary host commands.
- FFmpeg HLS and playlist stitching processing must set safe input flags and restrict allowed protocols to prevent malicious playlists from referencing sensitive local filesystem paths or internal cloud metadata service endpoints.
- When passing user-provided HTTP Live Streaming (HLS) `.m3u8` playlists to FFmpeg, sanitize the playlist contents to strip absolute paths and directory traversal (`../`) sequences to prevent arbitrary file read attacks.
- Video transcoding pipelines encoding H.264 YUV420p video must apply scaling filters that truncate width and height to even numbers to satisfy chroma subsampling macroblock alignment requirements.
- Writing uploaded multipart filenames to disk or reflecting user-supplied filenames into `Content-Disposition` headers without sanitization enables `../` path traversal or header injection. Strip directory paths with `basename`, apply a strict character allowlist, or use UUID filenames.
- Image processing pipelines must validate header dimensions (width * height) and set explicit pixel allocation limits before decoding raw bitmap frames to prevent small compressed images (decompression bombs) from exhausting host memory.
- Media processing pipelines must explicitly strip EXIF, IPTC, and XMP metadata from uploaded user photos and videos after orienting pixels to prevent exposure of sensitive location GPS data and device fingerprints.
- Explicitly disable the `URL` delegate and network fetching in ImageMagick's `policy.xml` when processing user-uploaded SVGs to prevent Server-Side Request Forgery (SSRF) and local file read attacks.
- Accepting uploaded images or documents solely by filename extension or client Content-Type header allows disguised executables or malformed payloads into storage and transcoding workers. Inspect file magic bytes server-side, enforce strict size and pixel limits, and re-encode untrusted media before serving.
- MP4 container metadata parsers must validate extended 64-bit atom header sizes against actual file bounds before allocating memory buffers to prevent integer wrapping and out-of-bounds memory reading.
- Chaining Node.js streams with `src.pipe(transform).pipe(dest)` does not forward errors or destroy upstream streams when a downstream stream fails, leaking file descriptors. Use `stream.pipeline()` or `stream/promises.pipeline()` for automatic cleanup.
- Document parsing pipelines extracting text or metadata from PDF files must maintain a visited set of indirect object identifiers and set strict recursion limits to prevent circular dictionary object references from hanging the parser.
- Executing CPU-bound cryptographic operations (`bcrypt` / `argon2`) directly inside the main asyncio event loop blocks all concurrent coroutines -> Offload CPU-bound tasks to `run_in_executor`.
- Including `Content-Type` when generating an S3 presigned `PUT` URL requires the client upload to send the exact same `Content-Type` header or S3 rejects it with `403 SignatureDoesNotMatch`. Pass the exact signed `Content-Type` from the client or omit it from the presigned signature.
- Decoding untrusted compressed images strictly after checking encoded byte size lets tiny multi-gigapixel decompression bombs exhaust worker RAM and crash image-processing pods. Enforce hard decoded width, height, and total pixel limits before allocating image buffers.
- Loading incoming user video or archive uploads wholly into process memory crashes small container replicas under concurrent large uploads. Stream chunks directly to object storage with strict size caps.
- Accepting uploaded files based solely on filename extensions or client-supplied Content-Type headers lets malformed or spoofed binaries enter processing pipelines; inspect file magic bytes server-side and enforce maximum decoded dimensions before processing.
- Enforce strict maximum upload byte limits, content-type sniffing, and processing timeouts before passing user media to transcoders or image decoders. Unbounded uploads enable decompression bombs and exhaust worker memory rapidly.
- Deleting scratch video and archive files only on happy-path completion fills worker disks whenever malformed inputs fail mid-job. Wrap scratch directories in unconditional finally cleanup and disk-usage monitors.

