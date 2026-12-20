# Candidate: Video Export Mixes Variable Frame Rate Causing Audio Drift
Target: playbooks/creative-and-media/audio-and-video/youtube-and-video-scripts.md
Rule: Importing variable-frame-rate screen captures directly into non-linear video timelines without transcoding to constant frame rate causes progressive lip-sync drift across longer edits. Conform variable-frame-rate sources to constant frame rate before assembling cuts.
Source Context: Tutorial video editing and screen-capture post-production pipeline
Evidence: Audio matches video cleanly at the start of a twenty-minute edit yet drifts noticeably out of sync by the closing segment.
