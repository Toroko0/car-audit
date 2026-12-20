---
id: creative-and-media/audio-and-video/short-form-video-and-hooks
pillar: creative-and-media
subdomain: audio-and-video
tags: [short-form, hooks, vertical-video, reels, retention]
file_types: ["*.srt", "*.vtt", "*.mp4", "*.mov"]
---
# Domain Playbook: Short-Form Video and Hooks

*Covers: TikTok, Reels, YouTube Shorts (15-60s), ad creatives, scroll-stop hooks, and visual pacing specs.*

## Map
- **0-3s Scroll-Stop Triad**: Simultaneous visual motion, bold hook text overlay, and spoken/SFX pattern break.
- **Single-Idea Constraint**: Strictly 1 thesis, transformation, or punchline per clip (zero multi-topic ramble).
- **UI Safe-Zone Framing**: Action, faces, and burned-in captions isolated inside platform-safe margins.
- **Sound-Off Legibility**: High-contrast dynamic captions (`3-5 words/chunk`) carrying full comprehension muted.
- **Loop & Share Trigger**: Final frame/line bridges cleanly back to Frame 1 or sparks a clear save/comment prompt.

## Simulate
1. **Muted 3-Second Thumb-Scroll Test**: Watch the first 3 seconds on a phone with volume at 0%. Verify visual movement, subject clarity, and on-screen hook text (`<= 8 words`) communicate stakes instantly without audio.
2. **Platform UI Safe-Zone Overlay Check**: Overlay TikTok/Reels/Shorts UI templates on the 9:16 (1080x1920) canvas. Confirm zero critical text, subtitles, or product shots fall inside the bottom `22%` (caption/description), right `15%` (like/comment icons), or top `12%` (search/tabs).
3. **Dead-Air & Filler Cut Sweep**: Inspect timeline waveform and word count (`165-190 WPM` tight edit). Remove every breath pause > 150ms, "um", and intro filler ("hey guys, quick tip").
4. **Payoff-Delay Audit**: Check when the promised result/twist lands. If the payoff hits at 0:12 in a 45-second clip, viewers swipe out at 0:13; restructure to build escalation until the final 5 seconds.
5. **30% Clip-Length Compression**: Trim a 55-second draft down to 35 seconds by deleting redundant setup clauses; verify hook-to-payoff velocity jumps noticeably.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Slow Breathing Room Intro | 1.5s blank stare or camera adjust before speaking | 60%+ viewers swipe away before word 1 finishes |
| UI-Covered Subtitles | Captions placed at bottom 15% of frame | Hidden behind handle, audio ticker, and "See more" UI |
| Crammed 3-Minute Essay | Trying to explain 5 nuanced steps in 45 seconds | Rushed gibberish; zero saves or shares |
| Landscape Auto-Crop Lazy Cut | Unreframed 16:9 zoomed to 9:16 with clipped faces | Looks low-effort; subjects drift off-screen |
| Weak "Follow For More" Outro | 5-second generic outro after payoff ends | Tanks completion rate and kills algorithmic loop |
| Micro-Font Paragraph Captions | 12-word subtitle block in thin white font over bright background | Unreadable on 6-inch mobile screens in daylight |

## Edge Cases
- **Paid Performance Ad Creatives**: Test 3 modular 0-3s hook variants attached to the same 20s body + CTA so creative fatigue is diagnosed by hook-hold rate (`3s / impressions`) vs. hold-to-CTA.
- **Tutorial / Recipe Saves**: Display final result in Frame 0-2 *before* Step 1, and keep ingredient/command specs on screen >= 1.5s or pinned in caption for repeat-play saves.
- **Cross-Platform Watermarks**: Never export with a rival platform's watermark (e.g., TikTok logo uploaded to Reels/Shorts), which triggers automated reach suppression.

## Personas
- **Thumb-Swiping Scroller**: Gives <= 1.8 seconds before swiping to the next clip.
- **Commuter (Sound-Off)**: Watches muted on train; relies 100% on visual storytelling and punchy captions.
- **Performance Media Buyer**: Audits 3-second thumbstop ratio, hold rate, and clear CTA clarity.
- **Motion Caption Editor**: Checks safe zones, contrast stroke/box, and frame-accurate cut sync.

## Line-Level & Implementation Checks
- **0-3s Hook Text & Word Cap**: Verify the opening hook overlay/line is `<= 8 words` and lands before `00:03.000` in the `.srt`/`.vtt` or script cue sheet.
- **Total Word-Count & Pacing Ceiling**: Confirm spoken script word count stays within `40-160 words` (`165-190 WPM` for 15-55s runtime) with zero filler greetings (`"hey guys"`, `"quick tip"`).
- **Caption Chunking & CPS Speed**: Check `.srt`/`.vtt` cues average `3-5 words/cue` (`<= 42 chars/line`) with no cue exceeding `22 chars/sec` or overlapping the next cue timestamp.
- **9:16 Safe-Zone & Resolution Spec**: Verify rendered video stream is `1080x1920` (9:16 vertical, `>= 30 fps`) and burned-in captions stay clear of the bottom `22%`, right `15%`, and top `12%` platform UI overlays.
- **Loudness & Breath-Gap Trim**: Confirm integrated audio targets `-14 LUFS` (`<= -1.0 dBTP`) and silence/breath gaps `> 150 ms` are trimmed in the edit.
- **Watermark & Loop Check**: Verify no rival platform watermark overlay is present and the final line/frame bridges back to Frame 1 without a dead-end `"follow for more"` tail.

## Verification Commands
```bash
# Verify 9:16 (1080x1920) geometry and frame rate on rendered short-form clips
for f in *.mp4 *.mov; do [ -f "$f" ] && ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$f"; done
# Measure integrated loudness (LUFS) and true peak (dBTP)
for f in *.mp4 *.mov; do [ -f "$f" ] && ffmpeg -nostats -i "$f" -af ebur128=peak=true -f null - 2>&1 | rg "(I:|Peak:)"; done 2>/dev/null || true
# Flag caption cues exceeding 5 words in SRT/VTT files
python3 -c "import glob, re; [print(f, blk.splitlines()[0], len(blk.split())) for f in glob.glob('*.srt')+glob.glob('*.vtt') for blk in open(f).read().split('\n\n') if '-->' in blk and len(' '.join(blk.splitlines()[2:]).split()) > 5]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When repurposing podcast clips to 9:16, cut out cross-talk and setup context aggressively—never start a short clip mid-pronoun ("that's why it failed") without an on-screen context header.
- **Short-Form Video Unlicensed Background Music Mute**: Publishing commercial short-form promo videos containing unlicensed background music tracks triggers automated platform mute strikes. Use royalty-free music libraries or licensed commercial audio tracks.
- **Short-Form 9:16 Video UI Overlay Caption Occlusion**: Placing burnt-in captions or graphic elements along vertical 9:16 video bottom edges obscures text behind platform UI overlays. Keep text and essential graphics within central 9:16 UI-safe margins.
- **Short-Form Video Delaying Visual Hook Past Three Seconds**: When a short-form video opens with a channel intro logo or slow throat-clearing before showing the visual payoff or tension, viewers swipe away within two seconds; start on frame one with motion, contrast, and the core premise.
- **Short-Form Video Relying on Audio Without Captions**: When short-form video exports without burned-in or SRT captions, muted mobile viewers scroll past before hearing the premise; add high-contrast synced captions positioned outside platform UI overlay safe zones.
- **Branded Intro Bumper Causing Early Short-Form Dropoff**: Opening short-form videos with a multi-second logo bumper or slow greeting before the core premise triggers immediate swipe-away attrition. Start on frame one with the visual or verbal hook and defer branding to the end.
- **Short-Form Video Hooks Delayed Past First Two Seconds**: Opening vertical short-form clips with animated brand logos, throat-clearing greetings, or context preambles triggers immediate swipe-away before the viewer understands the payoff. Start on the highest-tension visual frame and state the core promise or question within the opening two seconds.
- **Short-Form Video Captions Clipped by Platform UI Safe Zones**: Placing burned-in subtitles and hook text near the bottom or right edges of vertical videos lets platform action buttons and description overlays obscure key words. Keep captions and visual focal points inside the central safe zone tested against current mobile feed overlays.
- **Video Export Color Space Shift**: Exporting a Rec.709 video project using a Rec.2020 (HDR) color tag without tone mapping results in a washed-out, desaturated image on standard displays. Fix: Ensure the export color space matches the timeline working space and the target delivery platform (e.g., SDR/Rec.709 for web).
- Publishing vertical clips with unreviewed speech-to-text subtitles lets misspelled names, homophones, and awkward line breaks undercut credibility during muted mobile viewing. Proofread every caption frame, keep lines short and rhythmic, and highlight only key anchor words.

