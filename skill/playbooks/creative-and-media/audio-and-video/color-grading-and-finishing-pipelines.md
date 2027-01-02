---
id: creative-and-media/audio-and-video/color-grading-and-finishing-pipelines
pillar: creative-and-media
subdomain: audio-and-video
tags: [color-grading, aces, hdr-sdr, conform, delivery-qc]
file_types: ["*.cube", "*.cdl", "*.edl", "*.fcpxml", "*.otio", "*grade*", "*color*"]
---

# Domain Playbook: Color Grading & Finishing Pipelines

*Covers: ACES/Rec.709/P3 color-management pipelines, camera log-to-display transforms, LUT stacking, HDR-to-SDR trim passes, offline-to-online conform/EDL round-trips, broadcast legal luma/chroma limits, frame-rate/cadence handling, and final delivery QC.*

## Map
- **Scope Boundary**: Finishing pipeline, color-management, and technical-delivery QC audit only—never substitutes for an experienced finishing colorist's creative eye or a broadcaster's formal automated certification pass.
- **Input & Working Color Space**: Camera RAW/log profiles, IDTs, working space (`ACEScct`, `DaVinci Wide Gamut`, or scene-linear), and display ODTs (`Rec.709`, `P3-D65`, `Rec.2020 PQ`).
- **Offline-to-Online Conform**: Timecode continuity, reel names, variable frame-rate (`VFR`) clips, speed-ramp/optical-flow metadata, XML/EDL/OTIO round-trips, and missing-media relink verification.
- **Look, LUTs & Legal Limits**: Show LUT placement, node-order color math, gamut clipping/out-of-range saturation, and broadcast legal video/chroma ceilings (`IRE` / `10-bit` code values).
- **Render & Multi-Deliverable QC**: Codec bit-depth/chroma subsampling (`4:2:2` vs `4:2:0`), container tagging (`NCLC`/`color primaries/transfer/matrix`), HDR metadata (`MaxCLL`/`MaxFALL`), and archival textless masters.

## Simulate
1. **Double-Transform / Stacked LUT Clipping**:
   - Feed an already display-referred `Rec.709` screen recording or B-roll clip through an active camera `Log -> Rec.709` timeline transform. Shadows crush to flat black, skin tones clip orange, and highlights lose recoverable roll-off.
2. **NCLC / Gamma Tag Mismatch Across Players**:
   - Render a `Rec.709` master with missing or mismatched transfer-characteristic metadata (`1-1-1` vs `1-2-1` on macOS players). The grade looks accurate inside the grading suite but washes out pale gray in browsers and client review links.
3. **Mixed Frame-Rate Conform Drift**:
   - Round-trip a timeline containing `29.97` drop-frame archival clips and `24.00` cinema footage via EDL/XML into grading. Without normalized timebase locking and baked reference-wipe comparisons, speed-ramped shots slip several frames out of sync with dialogue.
4. **HDR-to-SDR Blind Auto-Trim**:
   - Deliver an `SDR` social cut directly from an un-trimmed `HDR PQ` master using an automated LUT clamp. Bright specular windows clip harshly while midtone skin shifts darker and desaturated compared to the approved HDR grade.

## Line-Level & Implementation Checks
- **Color-Management Configuration**: Verify input transforms are explicitly assigned per camera/source type (never blanket-applied to graphics, screen grabs, or stock `Rec.709` clips).
- **LUT & Node Order**: Confirm creative LUTs operate inside their documented input space (`Log` vs `Rec.709`) and never sit downstream of hard clipping nodes or broadcast legalizers.
- **Container Color Tagging**: Confirm render presets explicitly write primaries, transfer, and matrix metadata (`ffprobe` check) and match target web/broadcast delivery specs.
- **Conform Verification**: Check offline reference video difference-matte / wipe against the conformed online timeline before grading begins to catch slipped edits, missing dissolves, or wrong aspect crops.

## Verification Commands
```bash
# Inspect rendered master color metadata, frame rate, and pixel format
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt,r_frame_rate,color_space,color_transfer,color_primaries,color_range -of default=noprint_wrappers=1 <master_file>
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Unflagged double color transform** | Display-referred stock/graphics in log timeline | Crushed shadows, clipped neon skin tones, irreversible highlight clipping |
| **Missing container NCLC/color tags** | Export relies on player default gamma guess | Grade looks lifted/washed out in web browsers vs. grading monitor |
| **Grading on uncalibrated/auto-dimming display** | Ambient brightness or True Tone shifts mid-pass | Master looks too dark, green, or saturated on every other device |
| **Blind HDR-to-SDR automated clamp** | No dedicated SDR trim pass or knee roll-off | Blown highlights, muddy midtones, and off-hue brand colors in SDR exports |
| **8-bit grading on smooth gradients** | Heavy secondary keys/vignettes on 8-bit `4:2:0` | Visible sky banding and noisy chroma edges that worsen after platform transcoding |
| **Omitting textless & clean-feed masters** | Only burned-in titled export archived | International localization or re-edits require costly re-conforms and re-renders |

## Edge Cases
- **Variable Frame-Rate Screen Recordings**: Smartphone or screen-capture clips encoded in VFR drift out of lip-sync and drop frames unpredictably during finishing conform unless transcoded to constant frame-rate (`CFR`) mezzanine codecs first.
- **Full-Range vs. Video-Range Level Mismatch**: Interpreting `0–255` full-range footage as `16–235` legal range (or vice versa) shifts black levels noticeably milky or crushes shadow detail across every shot from that source.
- **Out-of-Gamut Neon LED Stage Lights**: Saturated blue/magenta practical LEDs clip a single color channel in `Rec.709`, turning smooth gradients into harsh flat patches unless gamut compression runs early in scene-linear space.
- **Alpha-Channel Premultiplication Fringing**: Compositing straight graphics over graded plates as premultiplied (or vice versa) produces thin dark or white halos around lower-thirds and logos on final export.

## Personas
- **Finishing Colorist**: Needs clean conform wipes, tagged source color spaces, calibrated reference monitoring, and headroom in `10-bit+` working space.
- **Post-Production Supervisor**: Needs deterministic EDL/OTIO round-trips, textless master archival, and verified delivery specs before platform upload deadlines.
- **Brand / Agency Reviewer**: Needs color-accurate browser review links matching the grading monitor so sign-off feedback isn't poisoned by player gamma mismatches.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When `Rec.709` graphics or screen captures enter a camera-log timeline without bypassing the input transform, double conversion crushes shadows and clips midtones; tag display-referred assets explicitly or place them downstream of the display ODT.
- When delivery masters omit explicit color primaries, transfer, and matrix container tags, web players and NLEs apply conflicting gamma guesses and shift export contrast; verify `NCLC` metadata with `ffprobe` on every deliverable.
- When VFR screen or phone recordings enter an EDL/XML finishing conform directly, frame timing slips relative to dialogue; transcode VFR media to constant frame-rate mezzanine codecs before offline edit lock.
- When LUTs or secondary film-grain passes are applied on `8-bit 4:2:0` compressed footage prior to platform transcoding, quantization banding breaks smooth skies and gradients into visible contour rings; grade inside a `10-bit+` working pipeline and add subtle dither before final delivery encoding.
- When grading suites leave OS auto-brightness, True Tone, or ambient room bias lighting shifting during a session, eye adaptation drifts hue and shadow density silently across reels; lock display luminance, disable dynamic OS tuning, and run under constant `D65` bias lighting.
- When projects archive only burned-in titled masters without a textless clean-feed export, downstream localization or legal edits force expensive re-conforms and re-renders; always output and checksum a textless clean master alongside every finalized deliverable.
- When HDR deliverables ship without verifying an automated or trimmed SDR fallback alongside peak luminance metadata (`MaxCLL`/`MaxFALL`), standard non-HDR phones and web players clip bright highlights flat or compress midtones muddy; verify both HDR waveform legality and a side-by-side SDR trim pass prior to upload.
