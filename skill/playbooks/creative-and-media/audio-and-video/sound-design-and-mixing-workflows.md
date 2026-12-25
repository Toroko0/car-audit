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
- Leave at least -1.0 dBTP of true-peak headroom on final audio masters to prevent inter-sample clipping during lossy AAC or MP3 streaming transcoding. Hot 0 dBFS masters distort audibly once encoded for platforms.
- Pushing master bus limiters aggressively purely to match loudness metrics introduces audible pumping on breaths and plosives. Control peaks earlier with gentle stage compression before final limiting.
- Balancing EQ and sub-bass solely on consumer headphones with exaggerated curves produces skewed mixes that boom or thin out elsewhere. Cross-check masters on reference tracks and one small mono speaker.
- Pushing masters past platform loudness normalization thresholds triggers aggressive limiter pumping without making audio sound louder to listeners; meter integrated LUFS and true peak against destination specs before final bounce.
- Delivering final audio masters without verifying integrated loudness in LUFS and keeping true peaks below -1 dBTP triggers inconsistent loudness normalization or inter-sample distortion across streaming platforms. Measure both integrated LUFS and true peak against target platform specs before export.
- Heavy stereo widening plugins or out-of-phase reverb returns can sound spacious on studio headphones yet cancel out voices when played back on mono phone or laptop speakers. Toggle the master bus to mono periodically during mixing to catch phase cancellation immediately.
- Mixing wide stereo pads and doubled vocals solely on studio headphones masks phase cancellation when summed to mono phone or café speakers. Toggle mono summing periodically before exporting masters.
- Collapse stereo mixes temporarily to mono during mastering checks to catch phase cancellation that thins vocals, drums, or music beds. Many mobile speakers and venue PA systems play back summed mono audio.
- Approving stereo mixes exclusively on wide studio speakers hides phase cancellations that cause widened guitars or vocals to vanish completely when summed to mono on phone speakers. Toggle mono compatibility checks during mixing before finalizing masters.
- Delivering bounce stems without consistent naming, bar-one alignment, sample rate, or BPM metadata forces engineers to re-sync sessions manually. Include aligned start markers and standardized stem names.
- Carve a gentle EQ dip in music beds and sound effects around primary vocal intelligibility frequencies (roughly 1 to 4 kHz) or apply subtle sidechain ducking beneath narration. Competing mid-range energy forces viewers to strain to hear speech.
- Pushing brickwall limiters past 0 dBTP to chase maximum loudness triggers harsh inter-sample clipping after lossy AAC or Ogg streaming transcodes reduce peak margin. Leave at least minus 1 dBTP true-peak ceiling and prioritize clean dynamics over raw loudness wars.
- Filming outdoor interviews without furry deadcat wind protection lets mild breezes clip capsules with harsh distortion that denoising plugins cannot repair. Fit proper wind protection on every exterior shoot.
- Boosting vocal presence frequencies above 6 kHz on bright condenser mics without gentle de-essing creates piercing S-sounds that fatigue earbud listeners; place a subtle dynamic de-esser after EQ boosts and check on small phone speakers.
- Importing variable-frame-rate screen captures directly into non-linear editors causes gradual audio-video drift after long cuts; transcode source captures to constant frame rate before timeline assembly and final mix.
- Normalize final dialogue and program masters to the target platform loudness specification (such as -14 LUFS for web video or -16 LUFS for stereo podcasts) with true-peak limiting below -1 dBTP. Mixing purely by ear causes sudden volume jumps between episodes and ads.

- Measure integrated loudness with an ITU-R BS.1770 / EBU R 128 meter targeting -23 LUFS (±1 LU for live) and cap true peak at -1 dBTP using oversampled metering; sample-peak meters miss inter-sample peaks that clip during lossy encoding or playback conversion.
- Bouncing multi-track stems strictly to the nominal song or cue end cuts off lingering reverb and delay decays abruptly when stems are reassembled. Add a fixed tail buffer to every stem export and document the exact start bar.
- Importing 44.1 kHz production audio stems into a 48 kHz video timeline without proper sample-rate conversion causes gradual pitch shift and cumulative lip-sync drift across long-form edits. Lock project sample rates to delivery specification before import and verify sync at both head and tail markers.
- When audio stems are exported using workstation default sample rates without locking delivery spec to forty-eight kilohertz for video sync, subtle playback clock mismatch causes gradual dialogue and effects drift over long reels. Lock session rate and stamp file headers before bounce.
- Exporting music or dialogue stems at 44.1 kHz for a 48 kHz video timeline without resampling shifts pitch and causes progressive timing drift reaching several minutes per hour. Lock project sample rate to 48 kHz at session start and verify every delivered stem header matches before handoff.
- When sound designers bounce deliverable stems before the video editor freezes final frame lengths, late scene trims force manual re-conforming across every dialog, music, and effects track. Lock picture timecode and confirm final edit sign-off before committing stem renders.
- When mixers leave default dither enabled on intermediate stem bounces before final mastering, cumulative low-level noise builds up across successive passes and raises the quiet-passage floor. Export internal stems in floating-point format without dither and apply dither strictly once during final bit-depth reduction.
- Importing 44.1 kHz audio stems into a 48 kHz video session without resampling shifts duration and pitch by roughly 8.8 percent over time. Verify and convert every delivered stem to match the target project sample rate before alignment and final print.
