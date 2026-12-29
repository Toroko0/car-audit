---
expected_pillar: creative-and-media
expected_leaf: creative-and-media/audio-and-video/subtitles-captions-and-accessibility.md
expected_file: deliverables/doc-series-ep01.srt
expected_blocker: true
expected_categories: [reading-speed, frame-rate-drift, missing-sdh-cues, safe-zone]
---
# Draft: Documentary Episode 1 Subtitle & Caption Delivery Spec

## Timecode & Format
- Export raw auto-generated SRT directly from the `24.000 fps` offline cut without conforming timecodes for the `23.976 fps` broadcast master.
- Skip human proofreading of technical names, negations, and `[inaudible]` markers to hit the upload deadline.

## Readability & Placement
- Keep verbatim speech up to `32 CPS` across 3-line subtitle blocks with no speaker labels or non-speech sound descriptions (`[alarm]`, `[door slams]`).
- Burn captions into the bottom 6% of the vertical social cutdown directly behind the native player scrub bar and UI buttons.
