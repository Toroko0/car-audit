---
id: creative-and-media/audio-and-video/voiceover-dubbing-and-adr
pillar: creative-and-media
subdomain: audio-and-video
tags:
  - voiceover
  - dubbing
  - adr
  - lip-sync
  - dialogue-replacement
file_types:
  - "*.md"
  - "*.txt"
  - "*.csv"
  - "*.srt"
  - "*dubbing*"
  - "*adr*"
  - "*voiceover*"
  - "*vo-*"
---
# Domain Playbook: Voiceover, Dubbing & ADR

*Covers: Studio voiceover (VO) direction and recording specs, ADR (automated dialogue replacement) cue/spotting sheets, multi-language lip-sync dubbing, syllable/timing expansion adaptation, pronunciation lexicons, M&E (Music & Effects) stem continuity, acoustic room matching, breath/de-click editing, and voice-talent / synthetic AI-voice rights and consent.*

## Map
1. **Spotting & Script Lock**: Confirm picture lock (exact timecode, frame rate, and drop-frame vs non-drop-frame) before logging ADR/dubbing cue sheets; separate on-screen lip-sync lines from off-screen/VO lines.
2. **Adaptation & Lexicon Control**: Map target-language syllable counts and bilabial/plosive lip closures (`p/b/m`), maintain a pronunciation glossary for proper nouns/acronyms, and verify localized phrasing fits natural emotional delivery.
3. **Recording Chain & Acoustic Matching**: Document mic choice, sample rate (`48 kHz / 24-bit`), noise floor (`<= -60 dBFS`), preamp headroom, pop filtering, and impulse-response/reverb matching for exterior or reverberant ADR scenes.
4. **Stems, QC & Rights Governance**: Verify clean, fully filled M&E (Music & Effects) stems containing zero original-language bleed, run frame-accurate sync playback checks, and verify signed buyout/territory/AI-cloning consent riders per performer.

## Simulate
- Play a translated dubbing pass over a close-up shot where the target language runs 25% longer than English: does the line rush unnaturally or drift past the shot cut without trimmed adaptation?
- Mute the original dialogue stem and audition the M&E stem alone: are footsteps, door slams, and room tone still intact, or do jarring silent dropouts expose missing foley underneath replacement dialogue?
- Audit a synthetic/AI-voiced or cloned ADR pickup line for legal release: is explicit written consent attached for model training, language expansion, and territory duration?

## Line-Level & Implementation Checks
- **Frame Rate & Timecode Lock**: Confirm cue sheets, `SRT`/script timecodes, and DAW sessions share identical `fps` (`23.976` vs `24` vs `29.97 DF/NDF`) and record a 2-pop (`1 kHz` tone at `-20 dBFS`, 1 frame) for sync verification.
- **Filled M&E Stem Parity**: Check that M&E stems include continuous ambience beds and restored PFX (production effects) where original dialogue was removed—no dead black-hole drops during speech pauses.
- **Pronunciation & Sensitivity Glossary**: Verify character names, medical/technical terms, brands, and regional idioms carry phonetic guides and approved takes prior to booking expensive studio hours.
- **Talent & AI-Voice Riders**: Confirm session contracts specify exact media channels, territories, perpetuity/renewal windows, and an explicit ban or scoped authorization for synthetic voice cloning/training.

## Verification Commands
```bash
# Scan VO/dubbing/ADR plans for missing picture lock, unfilled M&E, skipped 2-pops, or missing AI/voice consent
rg -ni "(TBD|TODO|no m&e|no 2.?pop|unlocked picture|skip pronunciation|ai clone|no consent|frame rate tbd)" *dubbing* *adr* *voiceover* *vo-* *.md *.txt 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Dubbing before picture lock** | Translating and booking studio VO while editorial trims are still active | Ripple cuts invalidate timecodes, forcing costly re-recording and re-conforming |
| **Unfilled / leaky M&E stem** | Shipping a raw muted-dialogue export instead of a fully filled M&E mix | Foreign dubs suffer dead silent holes or faint original-language bleed behind lines |
| **Dead-booth ADR in live scenes** | Cutting dry close-mic studio speech directly over windy outdoor footage | Replacement dialogue sounds pasted-on and "teleports" viewers out of the scene |
| **Literal word-for-word lip-sync** | Translating scripts strictly for fidelity without fitting syllable length or mouth shapes | Actors race unnaturally or speak visibly after the on-screen character stops moving |
| **Missing pronunciation lexicon** | Recording long series without an approved phonetic sheet across episodes | Proper nouns and technical terms shift pronunciation mid-season or across regions |
| **Ambiguous AI-voice rights** | Assuming standard VO buyouts permit cloning or translating a performer's voice | Unconsented synthetic reuse triggers guild disputes, takedowns, and legal liability |

## Edge Cases
- **Mismatched `23.976` vs `24.000` Cue Sheets**: Even a `0.1%` frame-rate mismatch causes roughly 3.6 seconds of drift per hour, throwing late-reel ADR cues noticeably out of sync despite looking aligned on minute one.
- **Close-Mic Breath & Plosive Density on Headphones**: Heavy compression on bright condenser VO tracks amplifies mouth clicks, wet lip smacks, and sharp sibilance (`5–8 kHz`) that pass unnoticed on studio monitors but fatigue podcast/mobile headphone listeners.
- **Group Walla / Effort Sounds Missing from Scripts**: Non-verbal reactions (laughs, gasps, grunts, background crowd chatter) left off spotting sheets either retain foreign voices or drop abruptly into silence during final dubs.
- **Remote Self-Tape Acoustic Inconsistency**: Blending remote talent recordings from untreated bedrooms with main-stage studio pickups creates shifting slapback echo and tonal mismatch across consecutive dialogue lines.

## Personas
- **Dubbing / ADR Supervisor**: Needs locked picture reference, verified `23.976/24/29.97` timecode parity, filled M&E stems, and frame-accurate 2-pops across every reel.
- **Voice Director / Talent**: Needs concise emotional intent, approved phonetic glossaries, realistic syllable-fit scripts, and clear contractual boundaries on synthetic/AI use.
- **Re-Recording Mixer**: Needs phase-clean, properly de-clicked dialogue stems matched to production perspective, room tone, and broadcast loudness targets.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When dubbing or ADR spotting starts before picture lock or omits a frame-rate-matched 2-pop reference, minor editorial trims and `23.976` vs `24 fps` drift knock late-reel dialogue seconds out of sync and force expensive studio re-records; lock edit picture first, stamp matching timecode metadata, and prepend a 1-frame 2-pop on every reel.
- When studios deliver an "M&E stem" by simply muting the original dialogue track without filling missing ambience and production foley, localized dubs contain jarring dead-air holes or faint bleed where original speech overlapped sound effects; audit M&E stems solo against picture and restore continuous room tone and SFX beds before dubbing.
- When ADR or voiceover pickups recorded on close-mic dead-booth condensers drop straight into exterior or reverberant scenes with no acoustic perspective match, dialogue sounds artificially pasted-on and breaks immersion; match mic distance, EQ roll-off, subtle impulse-response reverb, and continuous background ambience across the cut.
- When talent contracts treat a standard voiceover buyout as implicit permission for AI voice cloning, cross-language synthesis, or model training, unauthorized synthetic reuse triggers guild claims and takedown injunctions; require explicit written opt-in riders specifying allowed synthetic uses, territories, duration, and revocation terms.
