# Candidate: H264 Un-Aligned Keyframe Freeze
Target: playbooks/creative-and-media/audio-and-video/_index.md
Rule: Encoding HLS/DASH adaptive bitrate video streams without enforcing identical fixed keyframe (GOP) alignment across all resolution variants causes video freezing during stream quality switches. Fix: Force keyframe intervals to exact 2-second boundaries (-g 60 -keyint_min 60 -sc_threshold 0 in FFmpeg) across all target bitrates.
Source Context: configuring FFmpeg encoding profiles for an HLS live video streaming platform.
Evidence: Mobile video playback freezes on a black frame for 3 seconds whenever the player automatically switches from 720p to 1080p.
