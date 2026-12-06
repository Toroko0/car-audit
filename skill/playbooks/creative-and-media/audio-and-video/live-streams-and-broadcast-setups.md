---
id: creative-and-media/audio-and-video/live-streams-and-broadcast-setups
pillar: creative-and-media
subdomain: audio-and-video
tags: [livestream, broadcast, obs, redundancy, run-of-show]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always verify every scene's audio monitor/output matrix before going live; a muted mic on the "Screen Share" scene is the single most common 5-minute silent broadcast failure.
