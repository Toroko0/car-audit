---
id: operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events
pillar: operations-and-logistics
subdomain: events-and-travel
tags: [livestream, hybrid, broadcast, moderation, av]
---
# Domain Playbook: Livestreamed and Hybrid Events

*Covers: Live webinars, hybrid conferences, multi-camera streams, remote speaker integration, chat moderation, and failover architecture.*

## Map
- **Network & Encoder Redundancy:** Verify dedicated wired Ethernet (`>= 20 Mbps` symmetric upload for 1080p stream) isolated from attendee Wi-Fi, plus cellular/Starlink bonding or local dual-recording fallback.
- **Remote vs. In-Room Experience Parity:** Confirm remote attendees get clear slide feed (direct capture, never camera pointed at projector!), balanced room + remote audio, and active Q&A representation.
- **Show Caller & Producer Roles:** Separate Technical Director (switching/audio), Stream Monitor (watching public player on separate device), and Chat/Q&A Moderator (never have the speaker moderate live chat).
- **Pre-Broadcast Tech Rehearsal:** Verify remote speakers test mic, lighting, framing, screen-share audio, and corporate firewall/VPN bypass `>= 48 hours` before live air.
- **Recording & Post-Event Fallback:** Confirm dual local ISO recording on encoder/camera so brief CDN drops still yield a clean on-demand replay.

## Simulate
- **Upload Bandwidth & Bitrate Math:** Compute `Required Dedicated Upload = Stream_Bitrate (6 Mbps) * 2.5 headroom = 15 Mbps minimum` plus separate capacity for remote Zoom/StreamYard return feeds (`+5 Mbps`). Flag any venue sharing guest Wi-Fi with the broadcast encoder.
- **Audio Mix-Minus & Echo Trace:** Walk a hybrid Q&A where a remote speaker answers an in-room audience mic: verify mix-minus routing so remote speaker doesn't hear their own voice delayed by `400 ms` through venue PA speakers.
- **Stream Drop & Failover Drill:** Cut the primary Ethernet cable at `T+15m` in rehearsal: verify backup RTMP stream or cellular failover activates in `< 30 sec`, holding slate appears, and chat moderator posts status update.
- **Zoom-Bombing & Chat-Flood Stress Test:** Simulate 3 spammers posting links/slurs in live chat during keynote: verify slow-mode, link blocking, keyword filters, and instant moderator ban/delete permissions without interrupting the host.
- **Time-Zone & Join-Link Failure Check:** Walk a registered attendee clicking the calendar link 2 minutes before start: verify no surprise account-creation paywall, broken SSO redirect, or missing stream embed.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Camera pointed at projector screen | Slides filmed from back of room | Remote viewers see washed-out unreadable text and moire flicker |
| Shared venue Wi-Fi for stream | 300 attendees stream video/refresh phones | Broadcast bitrate craters, audio stutters, stream disconnects mid-keynote |
| Speaker self-moderates chat | Host tries to present slides while reading live chat | Awkward pauses, missed questions, and unchecked troll messages |
| Unchecked audio feedback loop | Remote caller's output routed back into their return feed | Deafening 500ms echo halts Q&A until someone mutes the whole hall |
| Corporate VPN / firewall block | Remote keynote speaker joins from bank/enterprise laptop | WebRTC/screen-share blocked 3 minutes before live slot |
| Single-point cloud recording only | CDN or stream platform drops for 4 minutes | Crucial segment permanently lost with no local backup recording |
| Forgotten in-room mic for Q&A | Audience member asks question without handheld mic | In-room hears fine; 1,000 livestream viewers hear 60 seconds of dead silence |

## Edge Cases
- **Copyright music takedown (DMCA):** Walk-in background Spotify playlist triggers automated YouTube/Twitch mute or stream termination mid-broadcast.
- **Screen-share notification leak:** Presenter shares full desktop instead of window; Slack DM or API dashboard flashes to 2,000 viewers.
- **Closed-captioning / ASL window crop:** Picture-in-picture slide overlay accidentally covers the live ASL interpreter or bottom-line captions.
- **Daylight Saving Time mismatch:** Global hybrid audience joins 1 hour early or late due to mismatched Europe/US DST transition weeks.
- **Dead-air hold screen mismatch:** Pre-show music continues playing over the first 20 seconds of speaker audio after switch to live.

## Personas
- **Remote Viewer on Mobile/Low Bandwidth:** Watches on a commuter train; tests adaptive bitrate, crisp direct slide feed, and legible font sizes.
- **Corporate-Firewalled Remote Guest Speaker:** Joins from strict enterprise hardware; tests browser fallback, pre-test check, and local slide backup.
- **Live Chat Moderator:** Handles 200 messages/min + Q&A curation; tests slow-mode controls, spam purge, and clean Slack/cue handoff to the stage MC.
- **Deaf / Hard-of-Hearing Viewer:** Relies on real-time captions and unobstructed ASL box; tests overlay positioning and audio transcript accuracy.
- **Solo Broadcast Tech (During Drop):** Must recover encoder outage in < 60s; tests pre-configured backup slate, dual recording, and Stream Monitor alert loop.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always feed slides directly via capture card/clean screen-share into the switcher (never film a room screen) and capture dual local recordings alongside the cloud stream.
- Use royalty-free/cleared hold music exclusively on any public-platform livestream to prevent automated mid-event DMCA stream kills.
