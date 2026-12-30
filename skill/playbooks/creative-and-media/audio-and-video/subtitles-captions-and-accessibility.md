---
id: creative-and-media/audio-and-video/subtitles-captions-and-accessibility
pillar: creative-and-media
subdomain: audio-and-video
tags: [subtitles, captions, accessibility, sdh, audio-description]
file_types: ["*.srt", "*.vtt", "*.ass", "*.ttml", "*.scc", "*caption*", "*subtitle*"]
---

# Domain Playbook: Subtitles, Captions & Media Accessibility

*Covers: Closed captions (SDH/CC), translated subtitle files (SRT/VTT/TTML), reading-speed and line-length budgets (CPS/CPL), shot-change timing and lip-sync drift, safe-zone placement avoiding UI chrome, speaker identification and non-speech audio cues, forced narratives, audio description scripting, and photosensitivity/flash-rate compliance.*

## Map
- **Scope Boundary**: Media captioning, subtitle timing, and audiovisual accessibility audit only—does not replace certified legal accessibility counsel (ADA/WCAG/EAA/CVAA compliance audits) or native-language cultural adaptation review.
- **Timing & Reading Speed**: Characters per second (`CPS`), characters per line (`CPL`), minimum/maximum cue duration, inter-cue frame gaps, and `23.976` vs `24.00` vs `29.97` drop-frame timecode locks.
- **Coverage & Access Tracks**: Sidecar vs burned-in delivery, SDH non-speech sound descriptions, speaker change prefixes, forced narrative (`FN`) tracks for foreign-language dialogue, and separate audio description (`AD`) mix tracks.
- **Visual Placement & Contrast**: Bottom/top safe zones clearing lower-thirds and mobile player chrome, opaque/semi-opaque backdrop boxes, font fallback for non-Latin scripts, and avoidance of rapid high-contrast flashing sequences.
- **Encoding & Distribution**: UTF-8 without BOM, line-ending consistency, escaped control tags (`<i>`, `<b>`), platform-specific caption specs, and sidecar filename/language-tag pairing (`en-US`, `ar`, `es-419`).

## Simulate
1. **Unchecked Reading Speed on Fast Dialogue**:
   - Feed a rapid technical interview or comedy clip into raw auto-transcription without condensing filler words. Captions flash past at `28–35 CPS` across three-line blocks, forcing viewers to read instead of watching the frame.
2. **UI Chrome Collision on Vertical & Web Players**:
   - Export subtitles positioned near the bottom 8% of the canvas with burned-in styling. On mobile short-form feeds and embedded web players, the scrub bar, caption toggle, and channel handle cover the second line of text completely.
3. **Timecode Drift Across Frame-Rate Conversion**:
   - Author an SRT file against a `24.000 fps` offline cut and ship it alongside a `23.976 fps` broadcast master. By minute 40, cues drift over two seconds ahead of spoken dialogue, destroying comedic timing and comprehension.
4. **Missing Speaker & Non-Speech Context (SDH)**:
   - Strip off-screen speaker names and sound effects (`[door slams]`, `[alarm beeps]`, `[sarcastic laughter]`) from a caption file to "keep it clean." Deaf and hard-of-hearing viewers lose plot-critical twists occurring outside the camera frame.

## Line-Level & Implementation Checks
- **Timecode & Overlap Hygiene**: Verify monotonically increasing start/end timestamps, zero negative durations, zero accidental overlapping cues, and minimum 2-frame gap across cuts where readability suffers.
- **CPS / CPL & Line-Break Balance**: Flag cues exceeding `17–20 CPS` (adult) or `42 CPL`, more than two lines per cue, or awkward breaks splitting articles, prepositions, or proper names across lines.
- **Encoding & Tag Sanitation**: Confirm UTF-8 (no BOM), no orphaned HTML/SSA override tags, and valid BCP-47 language codes on every sidecar track.
- **Forced Narratives & Safe Zones**: Check that foreign-language phrases, on-screen signs, and lower-thirds are never silently duplicated or obscured by bottom-anchored captions.

## Verification Commands
```bash
# Scan SRT/VTT files for missing UTF-8 hygiene, suspiciously long lines, or malformed timestamps
rg -n "(TBD|TODO|\[inaudible\]|\[music\]\s*$|-->\s*$|^\s*00:00:00,000\s*-->\s*00:00:00,000)" *.srt *.vtt *.ttml 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Unedited raw auto-captions** | Homophones, missing punctuation, filler spam | Misleads technical terms, brand names, and legal/medical disclaimers silently |
| **Exceeding CPS / 2-line budget** | Verbatim dense dialogue packed into short cues | Viewers cannot finish reading before cues vanish; accessibility value collapses |
| **Hardcoded bottom-edge burn-ins** | Text placed inside player chrome/lower-third zone | Mobile scrub bars and social UI hide critical dialogue lines permanently |
| **Frame-rate timecode mismatch** | `24.00` vs `23.976` or DF/NDF drop-frame drift | Subtitles start synced but slip seconds off by the end of long-form media |
| **Missing non-speech cues & speaker tags** | Only visible on-camera speech transcribed | Off-screen speakers, alarm cues, and emotional tone disappear for SDH viewers |
| **Ignoring photosensitive flash risk** | Strobe edits or UI flicker unchecked (`>3 Hz`) | Risk of triggering seizures and failing broadcast Harding/WCAG 2.3.1 checks |

## Edge Cases
- **Auto-Caption Hallucinated Negations**: Speech-to-text models frequently drop contractions (`can't` → `can`, `not` → omitted) in noisy audio, inverting the meaning of instructions or safety warnings unless manually proofread against the waveform.
- **RTL & Mixed Bidirectional Text**: Mixing Arabic or Hebrew dialogue with Latin brand names or numbers in plain SRT without Unicode directional isolates (`\u2066`–`\u2069`) reverses punctuation and scrambles sentence order in players.
- **Shot-Change Cue Flash**: Leaving a cue hanging for 1–3 frames across a hard camera cut tricks the eye into thinking the text changed, forcing viewers to re-read identical lines repeatedly.
- **Audio Description Window Starvation**: Fast, wall-to-wall voiceover leaves zero silent gaps for standard audio description, requiring either extended AD pauses or script trimming before final mix lock.

## Personas
- **Accessibility / Localization Lead**: Needs clean timecode hygiene, strict CPS/CPL compliance, accurate SDH cues, and UTF-8 sidecar tracks separated cleanly from textless video masters.
- **Deaf / Hard-of-Hearing Viewer**: Needs clear speaker attribution, atmospheric/plot sound cues, strong background contrast, and zero overlap with on-screen graphics.
- **Post-Production Producer**: Needs frame-rate-matched sidecar tracks, verified forced-narrative triggers, and early photosensitive flash screening before platform upload.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When caption tracks are authored at `24.000 fps` and delivered against a `23.976 fps` master without conforming timecodes, dialogue drifts by ~3.6 seconds per hour; lock caption authoring strictly to the final picture-locked master timebase and verify sync at start, midpoint, and tail.
- When burned-in captions sit below the lower-third safe zone on vertical or embedded players, native scrub bars and action icons obscure the bottom line; anchor captions above platform UI overlays and supply clean sidecar VTT/SRT tracks whenever the player supports toggling.
- When unproofread auto-captions transcribe technical or instructional audio, dropped negations and homophones invert safety-critical guidance; require a full human pass over numbers, proper nouns, negations, and `[inaudible]` markers before publishing.
- When multi-speaker caption tracks distinguish speakers solely by font color (green, yellow, cyan) without dash prefixes or `[Name]:` labels, colorblind viewers lose speaker attribution silently; always pair speaker changes with explicit text markers or line prefixes.
- When bottom-anchored SDH cues stay in the default lower position during on-screen nameplates, burned-in signs, or foreign-language title cards, stacked text becomes unreadable; reposition colliding cues to the top safe zone (`{\an8}` / `line:10%`) for those time ranges.
- When plot-relevant music lyrics or mood shifts are collapsed into a bare `[music]` tag, deaf and hard-of-hearing viewers miss narrative foreshadowing and tonal turns; transcribe audible lyrics with `♪` markers and describe tempo or mood cues briefly when story-relevant.
