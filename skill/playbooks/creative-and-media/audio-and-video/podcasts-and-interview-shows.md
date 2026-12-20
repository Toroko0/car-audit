---
id: creative-and-media/audio-and-video/podcasts-and-interview-shows
pillar: creative-and-media
subdomain: audio-and-video
tags: [podcasts, interviews, audio, rss, production]
file_types: ["*.wav", "*.mp3", "*.xml", "*.rss"]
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

## Line-Level & Implementation Checks
- **Double-Ender Track Format Lock**: Verify raw/edit WAV tracks are `48 kHz / 24-bit` (consistent sample rate across host/guest stems) with clap sync aligned within `<= 5 ms`.
- **Loudness & True-Peak Compliance**: Confirm exported stereo master measures `-16 LUFS` (`+/- 1 LU`) or `-19 LUFS` mono, with true peak `<= -1.5 dBTP` and zero `0.0 dBFS` clipping.
- **Cold-Open & Banter Timing**: Check episode outline/chapter markers so the cold-open hook lands in `20-45s` and pre-topic banter never exceeds `3:00` without a topic preview.
- **Show Notes & Chapter Timestamp Syntax**: Verify show notes include ascending `HH:MM:SS` or `MM:SS` chapter markers starting at `00:00`, guest bio/links, and zero `TBD`/`TODO` placeholders.
- **RSS Enclosure & Tag Completeness**: Validate RSS/XML feed items have valid `<enclosure url="..." length="..." type="audio/mpeg"/>`, `<itunes:duration>`, non-empty `<description>`, and `<guid>`.
- **Cover Art & Cross-Talk Check**: Confirm episode/show artwork is `3000x3000px` RGB PNG/JPEG and edit notes flag any unedited cross-talk or off-the-record cuts.

## Verification Commands
```bash
# Check sample rate, bit depth, and channels on WAV/MP3 masters and stems
for f in *.wav *.mp3; do [ -f "$f" ] && ffprobe -v error -select_streams a:0 -show_entries stream=sample_rate,bits_per_sample,channels -of csv=p=0 "$f"; done
# Measure integrated loudness (-16 LUFS stereo / -19 LUFS mono) and true peak (<= -1.5 dBTP)
for f in *.wav *.mp3; do [ -f "$f" ] && ffmpeg -nostats -i "$f" -af ebur128=peak=true -f null - 2>&1 | rg "(I:|Peak:)"; done 2>/dev/null || true
# Validate RSS XML enclosure and duration tags + scan show notes for placeholders
python3 -c "import glob, xml.etree.ElementTree as ET; [print(f, i.findtext('title'), i.find('enclosure') is not None) for f in glob.glob('*.xml')+glob.glob('*.rss') for i in ET.parse(f).findall('.//item')]"
rg -n "(TBD 2>/dev/null |TODO|PLACEHOLDER)" *.md || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always start the call with a 3-second silent room-tone capture and a simultaneous clap sync across all local recorders before starting conversation.
- **Audio Normalization Artifacting**: Applying strict peak normalization (-1.0 dBTP) without prior dynamic range compression on a highly dynamic vocal track causes the quiet sections to remain inaudible. Fix: Apply multi-band compression or manual vocal riding to level the dynamic range before the final peak normalization stage.
- **Podcast Spoken Dialogue Integrated Loudness Normalization**: Exporting podcast spoken dialogue episodes without loudness normalization leads to fluctuating listening volume across distribution platforms. Normalize final podcast master audio to minus 16 Integrated LUFS.
- **Multi-Host Podcast Microphone Bleed Phase Cancellation**: Recording two in-person podcast hosts with un-isolated microphones causes vocal comb filtering when both signals mix. Position directional cardioid microphones at least three times the distance between host and mic.
- **Podcast Session Skipping Room-Tone Recording**: When an interview records dialogue without capturing 30 seconds of silent room tone per location, cutting filler words introduces jarring digital silence drops; record clean room tone at the start of every session for seamless patch edits.
- **Remote Interview Recorded Without Local Backup Tracks**: When a remote podcast relies solely on the call platform's mixed cloud stream without local multitrack backups, network jitter permanently ruins the episode; require local WAV recording per speaker before starting.
- **Remote Podcast Relying Solely on Compressed Call Audio**: Recording remote podcast interviews exclusively from compressed VoIP call audio introduces unrecoverable packet-loss glitches and bandwidth throttling artifacts. Capture local uncompressed WAV tracks on each participant's device as the primary master.
- **Multi-Track Podcast Export Without Loudness Normalization**: Exporting spoken-word podcast episodes using peak normalization alone leaves volume wildly inconsistent across episodes and listeners' headphones compared with broadcast loudness standards. Target integrated loudness around negative sixteen LUFS for stereo podcasts with a true-peak ceiling of negative one dBTP.
- **Long-Form Podcast Published Without Transcript or Chapter Markers**: Publishing 60+ minute interview episodes without a searchable transcript or `podcast:chapters` timestamps hurts accessibility, SEO discovery, and listener retention. Generate and attach a reviewed transcript and chapter markers on release.
- **Remote Podcast Recording Without Local Double-Ender Backup**: Recording remote interviews solely from the video-call mix bakes network jitter, packet loss, and sample-rate drift into the master track. Record each participant locally (double-ender) and clap-sync at the start.
- **Podcast Remote Recording Sample Rate Drift Desync**: When multitrack recording remote guest interviews, mixing 44.1kHz and 48kHz audio streams without sample rate conversion causes cumulative lip-sync drift over long episodes; conform all guest recording tracks to 48kHz prior to editing.
- **Remote Podcast Recordings Relying on Single Compressed Call Track**: Recording a remote interview solely through the video call's mixed output bakes network dropouts, packet jitter, and echo cancellation artifacts permanently into the master file. Capture local double-ender lossless tracks per speaker and keep the call audio strictly as a backup sync reference.
- Placing a condenser microphone 18+ inches away in an untreated hard-walled room captures excessive room reverb that cannot be cleanly removed in post. Use a dynamic mic 3-5 inches from the mouth in a soft-furnished space.
- Hosting podcast MP3/M4A files on a server or CDN that omits `Accept-Ranges: bytes` and `206 Partial Content` responses breaks scrubbing and causes Apple Podcasts validation to fail. Serve audio from a range-capable CDN.
- Naming podcast episodes solely with numbered labels or cryptic inside references hides topic relevance from new listeners scanning directory feeds and search results. Lead titles with the concrete topic or guest expertise solved and keep episode numbers trailing cleanly at the end.
- Exporting podcast episodes without integrated loudness normalization (`-16 LUFS` stereo or `-19 LUFS` mono, `-1.5 dBTP` true-peak ceiling) forces listeners to constantly adjust volume between episodes and platforms. Normalize loudness before final export.
- Spending the opening several minutes of an interview show on lengthy sponsor reads, banter, and full biography recitals drives new listeners to skip away before hearing the guest's core insight. Open with a brief high-signal teaser clip and enter the central topic directly within sixty seconds.

