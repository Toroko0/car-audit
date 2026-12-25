---
id: creative-and-media/audio-and-video/music-arrangement-and-lyrics
pillar: creative-and-media
subdomain: audio-and-video
tags: [music, songwriting, arrangement, lyrics, composition]
file_types: ["*.txt", "*.als", "*.rpp", "*.mid", "*.wav"]
---
# Domain Playbook: Music Arrangement and Lyrics

*Covers: Song structures, instrumental arrangements, lyric sheets, vocal phrasing, and demo-to-production roadmaps.*

## Map
- **Macro Form & Timing**: Section map (Intro, Verse, Pre-Chorus, Chorus, Bridge, Outro), BPM, key, and bar counts.
- **Energy & Density Curve**: Dynamic contrast across sections (sparse verse -> wide explosive chorus -> stripped bridge).
- **Frequency & Register Allocation**: Distinct octave/timbre pockets for bass, chords, lead motif, and vocal.
- **Lyric Prosody & Narrative Arc**: Concrete imagery, stressed-syllable downbeat alignment, and breath-window spacing.
- **Hook & Earworm Anchor**: Melodic, rhythmic, or lyrical signature repeatable within 1 listen.

## Simulate
1. **Chorus Arrival & Hook Clock**: Calculate exact seconds to Chorus 1 (`Bars_Before_Chorus * Beats_Per_Bar * 60 / BPM`). For radio/streaming pop/rock/electronic tracks, verify Chorus 1 lands by `0:45-0:60` (or main drop by `0:30-0:45`); flag 90-second wandering intros unless intentional progressive/ambient genre.
2. **4-to-8 Bar Mutation Audit**: Walk the arrangement grid bar-by-bar. Verify at least one rhythmic, harmonic, or textural element enters or exits every 4-8 bars so loops never stagnate into flat wallpaper.
3. **Vocal Prosody & Breath-Gap Check**: Speak/sing every lyric line against a metronome. Verify natural word stresses (`CON-flict` vs `con-FLICT`) align with strong beats (1 and 3) and confirm explicit `>= 0.5-1.0 beat` breath windows between dense phrases.
4. **30% Track-Mute ("Cut Test")**: Solo the vocal/lead + bass + drums and mute 30% of pad/guitar/synth overdub layers. If the groove and emotional lift stay strong—or actually sound clearer—delete the muted clutter permanently.
5. **Melodic Contour & Register Separation**: Plot pitch ranges of Verse vs. Chorus melodies and accompanying pads/guitars. Verify the chorus lifts in pitch/rhythm/width above the verse and avoids mid-range mud (`250-600 Hz` clash).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Flat 100%-Energy Arrangement | Full drums, bass, and walls of synth play from Bar 1 to End | Chorus has nowhere to lift; listener ear fatigue sets in |
| Forced Prosody / Clumsy Scansion | Unstressed words ("the", "of") jammed onto downbeats | Lyrics sound awkward and amateur when sung |
| Copy-Paste Loop Stagnation | Identical 4-bar beat repeats unchanged for 32 bars | Listener skips track before Verse 2 |
| Vocal vs. Lead Frequency War | Busy distorted guitar or synth arpeggio occupies 1-4 kHz under vocal | Lyrics become unintelligible without cranking vocal painfully loud |
| Vague Hallmark Clichés | Abstract nouns ("broken heart", "endless night") with zero detail | Track sounds generic and emotionally forgettable |
| Breathless Wall of Syllables | 16th-note phrasing with zero rests across 8 bars | Singer runs out of air live; melody lacks memorable space |

## Edge Cases
- **Sync / Film / Game Loops**: Provide clean non-lyrical alt mixes, 15s/30s/60s cutdowns, and stinger endings on bar boundaries without abrupt reverb cutoffs.
- **Instrumental / Electronic / Lo-Fi**: Without lyrics, the main melodic motif, percussive ear-candy, and filter/automation sweeps must carry section storytelling every 8-16 bars.
- **Live Band vs. Studio Demo**: Audit whether multi-layered studio harmonies and 4 simultaneous guitar parts are playable by the touring lineup without awkward backing-track reliance.

## Personas
- **First-Time Streaming Listener**: Decides within 15 seconds whether to skip or save to playlist.
- **Lead Vocalist**: Flags awkward vowel shapes on high notes, tongue-twisters, and missing breath gaps.
- **Mix Engineer**: Hunts for arrangement crowding where 6 instruments fight the exact same octave.
- **A&R / Music Supervisor**: Evaluates chorus memorability, lyrical specificity, and sync editability.

## Line-Level & Implementation Checks
- **Header Metadata Completeness**: Verify lyric/arrangement sheets specify `BPM`, `Key/Scale`, `Time Signature`, and `Target Duration` at the top with no `TBD` fields.
- **Chorus Arrival Time Math**: Compute `Bars_Before_Chorus * Beats_Per_Bar * 60 / BPM` from the section map; flag pop/streaming arrangements where Chorus 1 lands after `60s` (`0:60`) unintentionally.
- **Section Bar-Count & Mutation Cadence**: Verify every section (`Intro`, `Verse`, `Pre-Chorus`, `Chorus`, `Bridge`, `Outro`) has explicit bar counts (typically multiples of `4` or `8`) and an arrangement change noted every `4-8 bars`.
- **Lyric Syllable & Breath-Window Check**: Scan verse/chorus lines for extreme syllable density (`> 14 syllables/bar` in standard pop/rock) or missing breath rests (`>= 0.5-1.0 beat`) between consecutive dense phrases.
- **Prosody & Stress-Alignment Annotation**: Check that stressed syllables in key hook lines align with strong beats (`1` and `3`) rather than forcing articles/prepositions (`"the"`, `"of"`, `"in"`) onto downbeats.
- **Alt-Mix & Cutdown Spec**: Confirm arrangement notes or bounce list include `Full`, `Instrumental`, `TV/Backing`, and bar-aligned stinger ending markers.

## Verification Commands
```bash
# Scan lyric and arrangement sheets for missing BPM/Key metadata or TBD markers
rg -n "(BPM 2>/dev/null |Key|Time Signature|TBD|TODO|\[ \])" *.md *.txt || true
# Compute chorus arrival time in seconds from BPM, beats-per-bar, and pre-chorus bars
python3 -c "bpm, beats, bars = 120, 4, 24; print(f'Chorus 1 at {bars*beats*60/bpm:.1f}s')"
# Verify demo/alt-mix WAV bounce durations and sample rates
for f in *.wav; do [ -f "$f" ] && ffprobe -v error -show_entries stream=sample_rate,channels -show_entries format=duration -of csv=p=0 "$f"; done
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- If the chorus still doesn't "hit" after turning up the faders, mute instruments in the 2 bars *before* the chorus (pre-chorus drop) rather than stacking more layers onto the chorus itself.
- **Music Production Instrument Lead Vocal Frequency Masking**: Mixing acoustic guitars or synths sharing the 1kHz to 3kHz frequency range with lead vocals creates vocal masking. Carve a narrow EQ notch in background instrument tracks at the lead vocal core frequency.
- **Music Arrangement Crowding 200-500Hz Low-Mid Range**: When a track stacks pads, guitars, and keys in the same 200-500Hz octave without arrangement separation, the mix sounds muddy regardless of EQ; assign each instrument a distinct register or rhythmic pocket during arrangement.
- **Stereo Widening on Sub-Bass Causing Mono Cancellation**: Applying stereo widening or chorus effects to sub-bass frequencies below 100 Hz causes phase cancellation on mono club PAs and mobile speakers. High-pass side channels below 100 Hz so sub-bass remains strictly mono.
- **Music Arrangement Without Dynamic Contrast Across Sections**: Keeping every instrument playing at full volume and density from verse one through the final chorus flattens emotional lift and fatigues listeners quickly. Pull out layers during verses and pre-choruses so choruses expand through contrast in density, register, and stereo width.
- **Music Arrangement Lacks Dynamic Contrast Between Verse and Chorus**: Keeping every instrument active at full density from intro to outro flattens emotional impact and causes listener fatigue before the chorus hits. Drop or thin elements in the pre-chorus so the chorus enters with measurable energy contrast.
- **Unfiltered Sub-Bass Frequencies Mask Kick and Bass Clarity**: Leaving sub-100 Hz energy active on non-bass instruments (guitars, pads, vocals) accumulates low-end mud and eats headroom on master limiters. Apply high-pass filters to non-bass tracks during arrangement and mixing.
- **Lead Vocal Masked by Mid-Range Pad in Same Octave**: Voicing dense synth pads or rhythm guitars in the exact same 1-3 kHz octave as the lead vocal masks lyric intelligibility even at high vocal fader levels. Carve a subtle 2-3 dB midrange dip in the accompaniment or transpose the pad voicing an octave.
- **Music Arrangement Crowding Vocal Midrange Frequencies**: Layering bright synth pads, distorted guitars, and busy chord voicings across the same one-to-four kilohertz band masks lead vocal intelligibility even when the vocal fader sits loud in the mix. Carve arrangement space with contrasting octaves, sparser phrasing behind lyrics, and gentle complementary EQ cuts.
- Layering thick stereo chord pads directly across the 1 to 4 kHz vocal presence band drowns lyrics at low playback volumes even when vocal faders sit loud. Carve gentle midrange pockets on competing instruments with subtractive EQ or arrange sparser backing during sung verses.
- Speak lyrics aloud against a metronome to align naturally stressed syllables onto strong musical downbeats before finalizing vocal melodies. Misplaced syllable stress makes clear phrases sound awkward and hard to remember when sung.
- When pushing master limiter gain reduction past comfortable margins, sharp consonants distort and mixes lose clarity; trim harsh peaks earlier on individual tracks and keep master limiting gentle.
- When guitars, keys, and vocals carry unused low-frequency rumble below 100 Hz, cumulative mud masks kick drums and bass clarity; apply gentle high-pass filtering on non-bass tracks to open low-end space.
- When brightening vocals with high-shelf EQ without controlling sibilance, sharp S and T peaks fatigue headphone listeners quickly; insert a subtle de-esser tuned to the harsh band before final compression.
- Locking instrumental backing keys before verifying peak chorus notes suit the lead vocalist forces tense strained deliveries in studio and live shows. Transpose rough scratch tracks to test comfortable range first.
- Keeping drums, pads, and leads layered at constant intensity through verses and choruses eliminates dynamic contrast so hooks land flat. Subtract elements in verses to let choruses open naturally.
- Stacking multiple rhythmic pads, guitars, and vocals inside the same midrange octave muddies clarity even before mixing starts; assign distinct register bands per instrument during arrangement so the lead vocal stays unobstructed.
- Layering bright guitars, synths, and pads across the same midrange octave as the lead vocal forces engineers to push vocal faders excessively just to preserve lyric intelligibility. Thin overlapping accompaniment parts in the vocal band during verse and chorus arrangement.
- When verses and choruses hit identical peak loudness, listeners experience fatigue and streaming normalizers squash chorus impact; reserve 3 to 6 dB of dynamic lift between quieter sections and peaks.
- Audition mixes briefly on small laptop or phone speakers alongside studio monitors to confirm basslines keep audible upper-harmonic definition. Sub-only bass vanishes completely on consumer playback devices.
- Overdubbing programmed drums and synths onto freely recorded scratch tracks with uneven tempo drift forces heavy time-stretching artifacts that weaken groove. Establish a finalized tempo map and guide click before tracking permanent studio takes.
- Create intentional dynamic contrast between verses, pre-choruses, and choruses by subtracting instruments or narrowing frequency register before peak sections enter. Keeping every track active at full loudness causes listener ear fatigue.
- Setting weak natural word syllables onto heavy bar downbeats breaks prosody and makes hooks harder to sing back accurately. Speak lines aloud to map natural emphasis before locking melody rhythm.
- Stacking relentless syllable runs across back-to-back bars leaves vocalists gasping on stage and weakens emotional phrasing. Carve realistic breath pauses between melodic lines during arrangement.
- Forcing naturally unstressed syllables onto strong musical downbeats makes vocal phrasing feel awkward and hard to sing clearly; read lyrics aloud against the pulse before tracking final vocals and trim extra syllables.
- Layering bright chords and busy synth leads directly across the vocal presence band muddies intelligibility even at loud fader levels. Carve arrangement space or subtle EQ pockets around lead vocals.
- When mixing exclusively in wide stereo headphones, phase conflicts disappear quietly until played on single-speaker phones or club rigs; toggle mono fold-down periodically to verify core instruments hold volume.
- Packing too many syllables into every musical bar leaves zero breathing space for phrasing and makes chorus hooks harder to remember on first listen. Trim filler modifiers, leave rhythmic rests before key phrases, and test singability aloud over a bare metronome before recording.
- When audio project templates ship with a bus limiter pinned at zero decibels true peak, streaming codec re-encoding introduces audible distortion on loud percussive hits. Leave at least one decibel of true-peak headroom on the final mix bus before export.
- Adding a late-song half-step or whole-step modulation without testing the highest chorus note pushes lead vocalists past their comfortable tessitura cliff. Verify peak notes in rehearsal with the actual performer before locking the final arrangement key.
