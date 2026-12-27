---
expected_pillar: creative-and-media
expected_leaf: creative-and-media/audio-and-video/color-grading-and-finishing-pipelines.md
expected_file: post/feature-film-grade-pipeline.otio
expected_blocker: true
expected_categories: [color-management, nclc-metadata, vfr-conform, hdr-sdr-trim, textless-master]
---
# Spec: Documentary Finishing & Color Grading Pipeline

## Input Color Space & LUT Setup
- Camera log footage, stock `Rec.709` B-roll, and broadcast motion graphics share one global timeline `Log -> Rec.709` LUT with no per-clip input color transform bypass.
- Creative look LUTs are applied downstream of a hard broadcast legalizer node.

## Conform & Frame Rate Handling
- Raw smartphone screen recordings encoded with variable frame-rate (`VFR`) are linked directly into the EDL/OTIO finishing conform without transcoding to constant frame-rate mezzanine files.
- No offline reference video wipe is scheduled before starting the final color pass.

## Delivery & HDR-to-SDR Export
- Final masters export without explicit `NCLC` color primaries, transfer, or matrix metadata tags.
- The `SDR` web delivery uses an automated `HDR PQ` clamp with no dedicated SDR trim pass or textless archival master.
