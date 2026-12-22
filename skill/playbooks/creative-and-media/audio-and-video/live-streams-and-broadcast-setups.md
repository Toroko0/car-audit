---
id: creative-and-media/audio-and-video/live-streams-and-broadcast-setups
pillar: creative-and-media
subdomain: audio-and-video
tags: [livestream, broadcast, obs, redundancy, run-of-show]
file_types: ["*.json", "*.yaml", "*run-of-show*"]
---
# Domain Playbook: Live Streams and Broadcast Setups

*Covers: Live webinars, Twitch/YouTube streams, virtual summits, OBS/vMix scene specs, and broadcast run-of-shows.*

## Map
- **Bitrate & Network Headroom**: Wired Ethernet upload budget (`>= 2x` stream bitrate) and encoder preset (NVENC/x264).
- **Scene & Hotkey Architecture**: Starting Soon, Main Cam, Screen+PIP, Guest Split, BRB/Technical-Difficulty, and Ending.
- **Audio Routing & Sync Chain**: Dedicated mic/game/music/guest buses, compressor/limiter, and lip-sync ms offset.
- **Run-of-Show & Timing Cue Sheet**: Minute-by-minute segments, lower-thirds triggers, sponsor reads, and Q&A handoffs.
- **Moderation & Failover Plan**: AutoMod filters, human mods, emergency kill-switch, and local ISO recording.

## Simulate
1. **Upload Bandwidth & Bitrate Margin Math**: Require `Available Stable Upload >= 2 * (Video Bitrate + Audio Bitrate)`. Example: 1080p60 @ 6,000 kbps + 160 kbps audio requires `>= 12.3 Mbps` sustained wired upload (never Wi-Fi); drop to 720p60 @ 3,500 kbps if margin fails.
2. **48-Hour Unlisted Dry-Run Smoke Test**: Stream privately for 15 minutes with all live cameras, guests, screen shares, and music active. Inspect recorded VOD for dropped frames (`< 0.5%`), A/V lip-sync drift (`<= +/- 30ms`), and desktop notification leaks.
3. **Single-Point-of-Failure (SPOF) Drill**: Simulate 4 live emergencies: (a) guest internet drops, (b) mic battery dies, (c) accidental browser tab leaks private info, (d) host Wi-Fi/power blips. Verify instant 1-hotkey recovery (`BRB` scene, backup wired mic, panic mute, UPS backup).
4. **Audio Ducking & Peak Check**: Monitor speech peaks at `-12 to -6 dBFS` with background music ducked to `-28 to -24 dBFS` (never overpowering voice) and a hard limiter at `-1.0 dBTP` to protect headphones during sudden laughs/yells.
5. **Run-of-Show 30% Delay Compression**: If a keynote guest arrives 15 minutes late to a 60-minute broadcast, mark pre-agreed accordion segments that shrink cleanly without cutting Q&A or core announcements.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Streaming Over Shared Wi-Fi | Packet loss spikes during Q&A or downloads | Stuttering 2 FPS slideshow and audio dropouts |
| Missing "Do Not Disturb" Mode | OS/Slack/email popups appear during screen share | Leaks confidential client data or credentials live |
| Zero Local ISO Recording | Relying solely on platform VOD after stream | Stream glitch permanently corrupts event archive |
| Unbounded Music / Echo Loop | Desktop audio routes guest Zoom back to guest | Unbearable feedback echo loop ruins live interview |
| No Emergency Privacy/BRB Hotkey | Host fumbles through OBS menus during leak/crash | Sensitive mistake stays visible for 20+ seconds |
| Unmoderated Live Chat | Raid or spam bots flood Q&A with zero mods/Slow Mode | Derails presenter and creates brand safety crisis |

## Edge Cases
- **Multi-Destination Simulcasting**: Keep bitrate compatible with the lowest-ceiling target (e.g., Twitch 6,000 kbps cap vs. YouTube 12,000+ kbps) or transcode via cloud relay to avoid saturating local upload.
- **DMCA / Copyright Music Safety**: Split copyrighted music tracks out of the VOD audio track (OBS Track 2) or use cleared royalty-free stems to prevent muted archives and channel strikes.
- **Hybrid In-Person + Remote Events**: Isolate venue PA audio from stream mix (`mix-minus` bus) so in-room reverb and mic feedback don't hit online viewers.

## Personas
- **Technical Director / Producer**: Watches dropped-frame stats, audio meters, and triggers scene/lower-third cues.
- **Live Viewer on Mobile**: Joins late, watches muted/caption-assisted, drops if audio clips or sync lags.
- **Remote Guest Speaker**: Needs clean browser link, wired earphones, and clear 5-minute countdown cue.
- **Chat Moderator**: Guards Q&A queue, slow-mode toggles, and spam/link bans.

## Line-Level & Implementation Checks
- **Run-of-Show Timecode Continuity**: Verify every segment row specifies `start_time`, `duration`, `end_time`, `scene_name`, `speaker`, and `owner` with zero time gaps, overlaps, or `TBD` cells.
- **Accordion / Delay-Compression Markers**: Confirm at least 20-30% of non-keynote segments are explicitly tagged `[FLEX]` or `[CUTTABLE]` with min/max durations for late-guest compression.
- **OBS/vMix Scene Audio Matrix**: Check exported scene collection JSON for every scene (`Main Cam`, `Screen+PIP`, `Guest Split`, `BRB`) to verify host mic is active on live scenes, muted on `BRB`, and copyrighted music is excluded from the VOD track.
- **Bitrate vs. Upload Headroom Math**: Verify configured video+audio bitrate (`kbps`) is `<= 50%` of measured wired upload bandwidth (`kbps`) and keyframe interval is locked to `2s`.
- **Emergency Hotkey & Mix-Minus Check**: Confirm `BRB/Privacy`, `Panic Mute`, and `Local ISO Record` hotkeys are bound without collisions, and remote guest audio routes through a `mix-minus` bus.
- **Pre-Stream Privacy & DND Checklist**: Verify OS Do-Not-Disturb, clean browser profile, and lower-third spelling/pronoun checks are marked complete before `T-30m`.

## Verification Commands
```bash
# Inspect OBS scene collection JSON for scenes, audio sources, and hotkey bindings
for f in *.json; do [ -f "$f" ] && jq -r '.scenes[]?.name // empty' "$f"; done
# Check CSV run-of-show files for empty cells or TBD/TODO entries
python3 -c "
import csv, glob
for f in glob.glob('*run-of-show*.csv')+glob.glob('*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() or 'TBD' in c.upper() for c in r):
                print(f, i, r)
"
rg -n "(TBD 2>/dev/null |TODO|PLACEHOLDER|\[ \])" *run-of-show*.md *.md *.yaml || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always verify every scene's audio monitor/output matrix before going live; a muted mic on the "Screen Share" scene is the single most common 5-minute silent broadcast failure.
- **Live Stream OBS Studio Audio Sync Offset Drift**: Encoding live streams where webcam video processing introduces frame delays causes out-of-sync audio. Measure video capture latency and apply matching millisecond audio sync offsets in streaming software.
- **Live Broadcast Launched Without Unlisted Test Stream**: When a live broadcast goes straight to the public stream key without a prior unlisted bitrate and audio-sync test, encoder drops and echo hit the live audience; run a 10-minute private test stream beforehand.
- **Livestream Using VBR Instead of CBR Causes Ingest Stutters**: Streaming to RTMP ingest servers with Variable Bitrate (VBR) causes sudden bitrate spikes during high-motion scenes that exceed upload bandwidth and drop frames. Enforce Constant Bitrate (CBR) with a 2-second buffer size.
- **Livestream Encoders Without Keyframe Interval Alignment**: Leaving live video encoder keyframe intervals on automatic or overly long gaps breaks adaptive bitrate switching and causes multi-second buffering stalls when viewers join mid-stream. Force a fixed constant-GOP keyframe interval of two seconds matching the ingest platform specification.
- **Livestream Variable Keyframe Interval Breaks HLS Segment Switching**: Streaming with variable or long keyframe intervals (GOP > 2s) prevents HLS/DASH adaptive bitrate players from switching quality cleanly and adds buffering latency. Lock the encoder keyframe interval to exactly 2 seconds (`keyint = 2 * fps`).
- **Livestream Setups Omitting Backup Audio Capture Path**: Routing production broadcast audio exclusively through a single USB interface without a backup feed leaves shows completely silent if a driver crashes or cable loosens live. Mirror main program audio to a secondary recorder or camera mic input and label emergency mute toggles clearly.
- **Livestream Desktop Audio Drowns Out Host Microphone**: Streaming game or demo audio at full gain without sidechain ducking or a dedicated vocal limiter lets sudden sound effects clip and bury the host's voice. Route desktop audio through a compressor sidechained to the microphone.
- **Livestream Desktop Notifications Leak Private Messages on Air**: Screen-sharing a primary OS desktop without enabling Do Not Disturb or isolating the capture to a single application window exposes incoming emails, API keys, and private messages to live viewers. Enable Do Not Disturb and capture specific windows.
- **Livestream Variable Keyframes Breaking Ingest Transcoding**: Broadcasting live video with variable keyframe intervals or no redundant ingest stream causes platform transcoder stalls and dropped streams. Lock keyframe intervals to 2 seconds and configure a backup ingest endpoint.
- Running high-bitrate livestream encoders over shared venue Wi-Fi exposes broadcasts to transient interference, dropped frames, and abrupt reconnect stalls during peak attendee traffic. Use dedicated wired Ethernet with cellular bonding or mobile hotspot failover configured before going live.
- Encoding HLS/DASH adaptive bitrate video streams without enforcing identical fixed keyframe (GOP) alignment across all resolution variants causes video freezing during stream quality switches. Fix: Force keyframe intervals to exact 2-second boundaries (-g 60 -keyint_min 60 -sc_threshold 0 in FFmpeg) across all target bitrates.
- Importing 44.1kHz audio recordings into a 48kHz video timeline without proper sample rate conversion causes cumulative lip-sync drift over long video playback durations. Fix: Resample all audio tracks to a uniform 48kHz sample rate using high-quality sinc interpolation prior to video timeline assembly.
- Editing screen capture or mobile video recorded with Variable Frame Rate (VFR) directly in professional Non-Linear Editors (NLE) causes dropped frames and audio desync. Fix: Transcode VFR recordings to a Constant Frame Rate (CFR) intermediate codec (like ProRes or DNxHR) before editing.
- Always capture a local high-bitrate recording alongside every live broadcast encode so post-event replays remain crisp if upstream internet drops frames. Platform VODs inherit every live network glitch permanently.
- Relying solely on platform cloud VOD archives after a livestream leaves shows with compressed bitrate or lost segments if network drops occur mid-broadcast; record a clean local ISO master simultaneously to SSD storage.
- When setting microphone gain near 0 dB during soft pre-show tests, energetic laughs or loud applause distort irreversibly on air; leave 6 to 12 dB of peak headroom and engage a gentle safety limiter.
- Using automatic microphone gain control during live broadcasts boosts background fan hiss wildly during quiet pauses and compresses loud vocal peaks unevenly. Disable AGC, set manual analog gain for clean headroom, and apply gentle manual compression instead.
- Mixing 44.1 kHz audio interfaces with 48 kHz video captures introduces gradual lip-sync drift that compounds across hour-long streams. Standardize every audio source to 48 kHz and verify sync before going live.
- Configuring encoder bitrate near measured maximum upload bandwidth guarantees frame drops whenever upstream jitter hits. Cap total stream bitrate at 70 to 80 percent of sustained upload capacity.
- When a live broadcast switches to a break screen without muting studio microphones at the scene level, off-camera chatter leaks on air; tie microphone mute states directly to break-screen scene transitions.
- Leaving live broadcast encoders on automatic or overly long keyframe intervals delays player startup, triggers re-buffering loops, and breaks HLS segment alignment across viewers. Lock GOP keyframe intervals to two seconds matching the target streaming ingest specification.
- When recording local backup video without checking remaining disk space beforehand, captures stop silently halfway through long broadcasts; verify at least double the expected file size is free before going live.
- Setting mic gain strictly during quiet pre-show soundchecks causes hard digital clipping when speakers laugh or raise volume mid-broadcast, ruining both live audio and archived replays. Leave 6 to 12 dB of headroom and engage a soft hardware or software limiter on the master vocal bus.
- Depending exclusively on cloud platform VOD recordings loses segments and blurs resolution whenever temporary upload drops occur. Record a clean high-bitrate local backup simultaneously on disk.
- Streaming directly over a single venue uplink without recording locally to fast storage forfeits the entire event archive if network congestion drops frames during the keynote. Enable simultaneous local high-bitrate recording alongside live streaming on dedicated SSD media.
- Display a clean starting-soon slate with event title, countdown timer, and muted-mic check at least five minutes before going live publicly. Jumping into an abrupt blank black frame makes early viewers leave assuming the broadcast failed.
- When live stream monitoring routes program audio to open speakers near a live microphone, viewers hear delayed echo and howling feedback; enforce closed-back headphones for all hosts and mute room speakers.
- Monitoring live broadcast audio through open room speakers feeds delayed guest voices right back into live microphones. Require closed-back headphones for all live hosts and guests.
- When broadcasting live video over congested Wi-Fi, packet loss triggers buffering and audio desync for viewers; connect encoders via wired Ethernet and run a five-minute unlisted test stream first.
- Answering scrolling live chat prompts silently confuses both live latecomers and later VOD replay audiences. Always paraphrase the viewer question briefly on mic before replying.
- Routing broadcast audio solely through one USB microphone without a secondary backup input leaves streams silent if the interface resets mid-show; configure a muted fallback mic scene and monitor live output peaks continuously.
- Run a five-minute unlisted test broadcast verifying bitrate stability, microphone sync, and scene audio routing at least one hour before every scheduled livestream. Discovering dropped frames or muted inputs live wastes opening audience attention.
- Showing encoder configuration dialogs during live screen shares exposes persistent RTMP stream keys to viewers, risking broadcast hijacking; keep keys hidden in masked profile configs and rotate keys immediately if flashed on air.
- Connect live broadcast encoders directly to wired Ethernet rather than crowded venue Wi-Fi whenever reliability matters. Radio congestion from audience phones triggers sudden packet loss and frozen frames mid-stream.
- Streaming high-bitrate live events over shared venue Wi-Fi exposes broadcasts to sudden RF congestion, packet drops, and full disconnects once attendee phones fill the room. Always run primary encoders over wired Ethernet with cellular bonding reserved for failover.

