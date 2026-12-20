# Candidate: Livestream Encoders Without Keyframe Interval Alignment
Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Leaving live video encoder keyframe intervals on automatic or overly long gaps breaks adaptive bitrate switching and causes multi-second buffering stalls when viewers join mid-stream. Force a fixed constant-GOP keyframe interval of two seconds matching the ingest platform specification.
Source Context: live video broadcast encoder setup
Evidence: Viewers experience sluggish seek recovery and delayed stream startup when encoder keyframes arrive irregularly across long intervals.
