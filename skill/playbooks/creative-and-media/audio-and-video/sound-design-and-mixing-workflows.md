---
id: creative-and-media/audio-and-video/sound-design-and-mixing-workflows
pillar: creative-and-media
subdomain: audio-and-video
tags: [audio-mixing, sound-design, mastering, loudness, stems]
file_types: ["*.wav", "*.mp3", "*.flac", "*.aiff", "*.als", "*.rpp"]
---
# Domain Playbook: Sound Design and Mixing Workflows

*Covers: Music mixing/mastering plans, film/game SFX pipelines, loudness compliance, and multi-stem deliverables.*

## Map
- **Gain Staging & Headroom**: Track clip-gain baseline (`-18 dBFS` RMS), bus headroom (`-6 dBFS` peaks), and zero-clipping chain.
- **Frequency & Dynamic Architecture**: High-pass cleanup, sub/kick phase alignment, vocal/dialogue carving, and bus compression.
- **Loudness & Delivery Spec**: Target integrated LUFS and true-peak ceiling (`dBTP`) per distribution platform.
- **Translation & Phase Matrix**: Reference checks across studio monitors, headphones, phone speaker, and mono sum.
- **Stem & Archive Package**: Clean sample-rate/bit-depth lock (`48kHz/24-bit` video; `44.1/48kHz` music), naming, and print recalls.

## Simulate
1. **Loudness & True-Peak Spec Gate**: Measure final renders via ITU-R BS.1770 / EBU R128 metering:
   - Streaming Music: `-14 to -9 LUFS` integrated (genre dependent), `<= -1.0 dBTP` true peak.
   - YouTube / Social Video: `-14 LUFS`, `<= -1.0 dBTP`.
   - Broadcast / Film TV: `-24 LKFS (+/- 1)` (`-23 LUFS` EBU), `<= -2.0 dBTP`.
   Flag any inter-sample peak exceeding `0.0 dBTP` that causes codec distortion on AAC/MP3 transcode.
2. **Mono-Sum & Phone-Speaker Translation Test**: Collapse the stereo bus to Mono and listen at low volume (`~65 dB SPL`) plus a tiny phone speaker. Verify lead vocals/dialogue and snare stay intact and wide stereo pads/guitars don't vanish via phase cancellation (`correlation >= +0.3`).
3. **3-Reference A/B Level-Matched Check**: Match commercial reference track loudness to within `+/- 0.5 LUFS` of your mix before toggling A/B (never judge uncalibrated louder mixes as "better"). Check sub-bass weight (`30-80 Hz`), vocal presence (`2-4 kHz`), and harshness (`5-8 kHz`).
4. **Dialogue / SFX Masking Stress Test (Film/Games)**: Play the busiest explosion/music cue simultaneously with whispered dialogue. Confirm dialogue intelligibility holds via dynamic EQ/sidechain ducking without pumping artifacts.
5. **Stem Null & Completeness Audit**: Sum all exported stems (`Drums + Bass + Music + Vocals`) against the printed Full Mix in phase-inverted polarity check. Verify they null cleanly (accounting for master-bus nonlinearities) and zero unprinted send effects (reverb tails) are missing from stems.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Mixing into a Clipping Master | Master bus hits red (+2 dBFS) before limiter slapped on | Harsh digital distortion and crushed transient punch |
| Uncalibrated Reference A/B | Comparing -18 LUFS mix against -8 LUFS master | Ear tricked by sheer volume; mix stays muddy or thin |
| Stereo-Widener Phase Collapse | Extreme Haas/widener plugins on bass or lead synth | Instrument disappears completely on mono club PA or phones |
| Sub-Bass / Kick Mud Pileup | Unfiltered 30-100 Hz rumble across guitars, pads, and reverb | Eaten headroom; weak bloated low end on subwoofers |
| Over-Compressed "Sausage" Dynamic | Zero crest factor (`< 5 dB` dynamic range) on acoustic/film | Listener fatigue; loudness normalization turns mix *down* |
| Broken / Dry Stem Exports | Stems exported solo bypassing bus compression or reverb returns | Client/sync editor gets dry disconnected tracks |

## Edge Cases
- **Game Audio (Wwise/FMOD)**: Normalize SFX assets consistently (`-18 to -12 LUFS` per category), enforce voice-count stealing limits, and trim silence tails strictly to conserve RAM and CPU.
- **Vinyl Mastering Prep**: High-pass side information below `100-150 Hz` (mono bass) and tame extreme sibilance (`6-9 kHz`) so cutting stylus doesn't jump the groove.
- **Field / Location Dialogue Cleanup**: Preserve gentle room-tone fills across spectral edits ("de-noise") so dialogue cuts don't sound gated or underwater between sentences.

## Personas
- **Mastering Engineer**: Demands `-6 to -3 dB` headroom, zero master-bus brickwall limiting, and clean pre-master naming.
- **Sync / Trailer Editor**: Needs perfectly synced `Instrumental`, `No-Percussion`, and `Stems` printing exact bar-1 start.
- **Smartphone Listener**: Hears 0% sub-bass below 120 Hz; relies on upper harmonics and mono clarity.
- **Broadcast QC Inspector**: Automated fail for > `-2.0 dBTP` peaks, dialogue loudness violations, or phase inversion.

## Line-Level & Implementation Checks
- **Sample-Rate & Bit-Depth Consistency**: Verify all deliverables and stems share exact sample rate/bit depth (`48 kHz / 24-bit` video/game; `44.1` or `48 kHz / 24-bit` music) with zero accidental `44.1/48 kHz` mismatch.
- **Integrated Loudness & True-Peak Ceiling**: Confirm rendered masters hit target spec (`-14 to -9 LUFS` music, `-14 LUFS` YouTube/social, `-24 LKFS / -23 LUFS` broadcast) with true peak `<= -1.0 dBTP` (`<= -2.0 dBTP` broadcast).
- **Pre-Master Headroom & DC Offset**: Verify pre-master bounces peak between `-6.0` and `-3.0 dBFS` with zero clipped samples (`0` overs) and negligible DC offset.
- **Mono Compatibility & Phase Correlation**: Check stereo mixes for phase correlation `>= +0.3` across chorus/drop sections and verify low-end (`< 120 Hz`) sums cleanly in mono.
- **Stem Length & Tail Alignment**: Confirm every exported stem (`Drums`, `Bass`, `Music`, `Vocals`, `SFX`) has identical start-to-end sample duration (`bar 1` to final reverb tail) so stems align automatically on import.
- **Silence-Tail & Asset Naming Hygiene**: For game/SFX packs, verify leading/trailing silence is trimmed (`<= 10 ms` head, clean fade-out tail) and filenames follow `Category_Asset_Var01.wav` without spaces.

## Verification Commands
```bash
# Verify uniform sample rate, bit depth, channels, and exact duration across stems
for f in *.wav *.flac *.aiff; do [ -f "$f" ] && ffprobe -v error -show_entries stream=sample_rate,bits_per_raw_sample,channels -show_entries format=duration -of csv=p=0 "$f"; done
# Check integrated LUFS and true-peak (dBTP) compliance
for f in *.wav *.mp3 *.flac; do [ -f "$f" ] && ffmpeg -nostats -i "$f" -af ebur128=peak=true -f null - 2>&1 | rg "(I:|Peak:)"; done 2>/dev/null || true
# Check pre-master peak headroom and DC offset
for f in *.wav; do [ -f "$f" ] && ffmpeg -nostats -i "$f" -af astats=metadata=1:reset=1 -f null - 2>&1 | rg "(Peak level dB|DC offset|Flat factor)"; done 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always listen through an AAC/MP3 preview codec encoder before shipping masters with aggressive `-0.1 dBTP` ceilings; lossy encoding adds +0.5 to +1.2 dB of peak overshoot that clips cheap DACs.
- **Variable Frame Rate Audio Desync**: Transcode variable frame rate screen recordings to constant frame rate before editing to prevent cumulative audio sync drift.
- **Film Post-Production Ambient Noise Floor Phase Clash**: Editing dialogue tracks from multiple microphone sources without cross-fading room tone introduces abrupt background noise drop-outs. Match ambient room tone tracks continuously across all dialogue edits.
- **Audio Mix Delivered Without Loudness Normalization Target**: When an audio mix is exported by ear without measuring integrated LUFS and true-peak ceilings, streaming platforms apply aggressive limiting or gain reduction; meter to target loudness before final bounce.
- **Audio Mix Checked Only on Consumer Bass-Boosted Headphones**: When a mix is finalized solely on consumer bass-heavy headphones without checking mono compatibility or small speakers, low-end levels translate thin or phase-cancel elsewhere; reference mixes in mono and on at least one secondary speaker pair.
- **Inter-Sample Clipping During Lossy Audio Transcoding**: Mastering audio to 0.0 dBFS without true-peak headroom causes inter-sample clipping and audible distortion after AAC or MP3 transcoding. Set a true-peak limiter ceiling at -1.0 dBTP or lower before exporting masters.
