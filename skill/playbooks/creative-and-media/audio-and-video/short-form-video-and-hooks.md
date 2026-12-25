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
- Running blind center-crop exports from widescreen footage clips active speakers' heads whenever they lean off-axis. Review vertical safe-frame framing manually before final export.
- Positioning burned-in captions along the bottom margin hides words behind mobile app progress bars, titles, and action icons. Keep critical text strictly inside the central vertical safe frame.
- Ending short vertical clips with slow fade-outs or generic outros triggers instant swipe-offs before playback loops cleanly. Trim final pauses tightly and echo the opening line rhythm where natural.
- Retaining unclipped inhale gaps and trailing silences across rapid edits drags pacing and lowers completion rates on short vertical feeds. Trim clip edges tightly onto active speech waveforms.
- Spending the first three seconds on animated logos or generic greetings triggers immediate swipe-away before viewers understand the payoff. Lead frame one with the core question, result, or visual tension.
- Closing fifteen-to-thirty-second clips with trailing silence or goodbye waves triggers instant swipes before replay; trim dead air strictly at the final spoken syllable to encourage clean seamless loops.
- Placing burned-in subtitles flush against the bottom or right edges causes mobile player buttons and description overlays to cover text; constrain captions inside vertical safe-zone margins verified across target platforms.
- Placing burned-in subtitles or key calls-to-action near the bottom edge or right margin of vertical 9:16 video gets covered by native platform descriptions, like buttons, and comment icons. Keep all readable text inside central safe-zone guides before exporting masters.
- Add readable captions and a brief opening visual title matching the hook so viewers scrolling on mute understand the topic instantly. Relying strictly on spoken audio loses silent mobile viewers inside two seconds.
- Open short-form vertical videos with the core visual payoff, conflict, or concrete promise inside the first two seconds before displaying branding or context. Animated logo bumpers trigger immediate scroll-away before viewers understand the topic.
- Opening vertical short-form clips with animated logos, channel greetings, or slow fades loses impatient scrolling viewers within the first two seconds before the core premise lands. Lead on frame one with the visual hook, tension, or payoff claim and save branding for end cards or subtle watermarks.
- Publishing vertical clips without burned-in or closed captions alienates commuters and silent-scrolling viewers who never unmute until the hook already passed. Add high-contrast readable captions positioned strictly inside platform UI safe zones clear of right-rail buttons and bottom captions.
- Opening vertical social clips on static talking-head shots with slow pacing lets viewers swipe past before audio context registers. Combine an immediate visual anchor, crisp text hook, and clear premise inside the opening seconds.
- Cut introductory throat-clearing greetings and start straight on the core tension, result, or visual surprise in frame one. Generic welcome lines trigger instant scroll-away on fast vertical feeds.
- Keep burned-in captions, product callouts, and key subjects inside safe center margins clear of right-side icon columns and bottom caption drawers on vertical video apps. Placing text near edges gets obscured on real phones.
- Exporting voiceover tracks above minus one decibel true peak triggers aggressive platform limiter distortion and pumping on mobile speakers. Normalize short-form masters to minus fourteen LUFS integrated with a hard ceiling at minus one dBTP.
- Exporting vertical clips with dialogue normalized near 0 dBFS clips heavily when platforms transcode audio down to lossy AAC, producing harsh distortion that triggers immediate swipe-away. Keep true peaks below -1 dBTP and master dialogue loudness around -14 LUFS before uploading.
- When background music tracks are mixed inside editing headphones and exported without a final speech-to-music loudness check on small speakers, phone listeners miss the opening hook words and swipe away. Verify dialogue intelligibility at low phone volume before publishing.
- When mobile recording apps apply automatic gain control to a quiet room before the first spoken word, the opening hook starts with amplified room hiss followed by sudden compression pumping. Lock input gain manually and apply gentle loudness normalization during editing before publishing.
- Exporting a vertical video even one second beyond a platform short-form duration limit disqualifies it from the short-form feed or abruptly trims the final call to action. Set timeline markers two seconds under the hard platform duration cap before final export.
