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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Livestream Variable Keyframe Interval Breaks HLS Segment Switching**: Streaming with variable or long keyframe intervals (GOP > 2s) prevents HLS/DASH adaptive bitrate players from switching quality cleanly and adds buffering latency. Lock the encoder keyframe interval to exactly 2 seconds (`keyint = 2 * fps`).
- Mixing 44.1 kHz audio interfaces with 48 kHz video captures introduces gradual lip-sync drift that compounds across hour-long streams. Standardize every audio source to 48 kHz and verify sync before going live.
- When setting microphone gain near 0 dB during soft pre-show tests, energetic laughs or loud applause distort irreversibly on air; leave 6 to 12 dB of peak headroom and engage a gentle safety limiter.
- Importing 44.1kHz audio recordings into a 48kHz video timeline without proper sample rate conversion causes cumulative lip-sync drift over long video playback durations. Fix: Resample all audio tracks to a uniform 48kHz sample rate using high-quality sinc interpolation prior to video timeline assembly.
- Showing encoder configuration dialogs during live screen shares exposes persistent RTMP stream keys to viewers, risking broadcast hijacking; keep keys hidden in masked profile configs and rotate keys immediately if flashed on air.
- When live stream monitoring routes program audio to open speakers near a live microphone, viewers hear delayed echo and howling feedback; enforce closed-back headphones for all hosts and mute room speakers.
- Editing screen capture or mobile video recorded with Variable Frame Rate (VFR) directly in professional Non-Linear Editors (NLE) causes dropped frames and audio desync. Fix: Transcode VFR recordings to a Constant Frame Rate (CFR) intermediate codec (like ProRes or DNxHR) before editing.
- Configuring encoder bitrate near measured maximum upload bandwidth guarantees frame drops whenever upstream jitter hits. Cap total stream bitrate at 70 to 80 percent of sustained upload capacity.
