# Candidate: Livestream Bitrate Exceeding Upload Headroom
Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: Configuring encoder bitrate near measured maximum upload bandwidth guarantees frame drops whenever upstream jitter hits. Cap total stream bitrate at 70 to 80 percent of sustained upload capacity.
Source Context: Live broadcast encoder configuration
Evidence: Broadcast stutters intermittently despite passing a single short speed test beforehand.
