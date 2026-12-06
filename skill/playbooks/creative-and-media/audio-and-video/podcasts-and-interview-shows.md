---
id: creative-and-media/audio-and-video/podcasts-and-interview-shows
pillar: creative-and-media
subdomain: audio-and-video
tags: [podcasts, interviews, audio, rss, production]
---
# Domain Playbook: Podcasts and Interview Shows

*Covers: Episode outlines, guest interview prep, recording chains, edit specs, show notes, and RSS distribution.*

## Map
- **Listener Promise & Episode Spine**: Single clear thesis or tension driving the episode (not "we chat about X").
- **Cold Open & Hook Architecture**: 20-45s high-intrigue soundbite upfront before theme music/intro credits.
- **Guest Prep & Question Arc**: Warm-up anchor -> deep mechanism/story -> contrarian pushback -> concrete takeaway.
- **Double-Ender Recording Chain**: Local isolated tracks (`48kHz / 24-bit WAV`), wired mics/headphones, and fallback recorder.
- **Post-Production & RSS Packaging**: Loudness spec, chapter markers, searchable show notes, and cover-art legibility.

## Simulate
1. **First-2-Minute Cold Listener Test**: Listen to `0:00-2:00` as a brand-new subscriber. Flag > 20 seconds of inside-joke banter, mic checks, or generic bio reading ("tell us about your background") before the episode's core tension starts.
2. **Double-Ender & SPOF Audio Audit**: Verify guest and host record locally (Riverside/Zencastr/local DAW) in separate tracks *plus* a cloud backup. Confirm guest wears wired headphones (zero speaker echo bleed) and closes noisy browser tabs.
3. **Loudness & Headroom Check**: Validate exported master at `-16 LUFS` integrated (stereo) or `-19 LUFS` (mono) with `-1.5 dBTP` true peak max so listeners don't blow eardrums switching from music apps or strain in a noisy car.
4. **Monosyllabic / PR-Trained Guest Stress Test**: Review interview questions for closed yes/no phrasing or softball prompts. Rewrite into open story triggers ("Walk me through the exact hour X broke...") with 2 prepared follow-up pivots.
5. **30% Runtime Edit Trim**: Audit a 60-minute raw interview cut down to 40 minutes by cutting filler ("sort of, you know"), false starts, and tangent repetition—check if episode energy surges.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Tell Us Your Life Story" Opener | First 15 minutes recite guest's LinkedIn bio | Regular listeners tune out; cold listeners drop |
| Zoom-Only Single Audio Track | Guest coughs or overlaps host on single compressed file | Uneditable audio cross-talk and robotic artifacting |
| Loud Intro Music / Whisper Voice | Theme blasts at -8 LUFS; dialogue sits at -26 LUFS | Listeners constantly ride car volume knob |
| Unprepared Host / Checklist Reading | Host jumps rigidly to Q4 ignoring bombshell in Q3 | Misses best interview moment; sounds robotic |
| Missing Show Notes & Chapters | Description is 2 sentences with zero links or timestamps | Poor search discovery and low listener trust |
| Unchecked RSS / Cover Art Thumbnail | 3000x3000px cover has tiny 14pt subtitle text | Illegible at 100px mobile app thumbnail size |

## Edge Cases
- **Co-Hosted Banter Shows**: Cap pre-topic banter at <= 3 minutes or place it *after* a 15-second hook previewing the main segment so search-driven listeners know they're in the right room.
- **Video + Audio Simulcast**: Avoid purely visual jokes ("look at this chart on screen") without describing the data verbally for audio-only commuters.
- **Sensitive / Legal Disclosures**: Confirm guest sign-off on recording release and flag off-the-record requests in the edit log immediately after wrap before raw files hit editors.

## Personas
- **Highway Commuter Listener**: Listens at 1.5x speed over road noise; needs tight compression and zero dead air.
- **Busy First-Time Guest**: Needs 3 bullet prep notes, mic/headphone check 10 min early, and clear calendar invite.
- **Audio Editor**: Demands isolated WAV tracks, clap sync, and timestamped cut notes.
- **Podcast Directory Browser**: Decides in 5 seconds from 100px cover art and episode title alone.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always start the call with a 3-second silent room-tone capture and a simultaneous clap sync across all local recorders before starting conversation.
