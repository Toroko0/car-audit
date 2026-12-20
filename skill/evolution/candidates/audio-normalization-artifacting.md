# Candidate: Audio Normalization Artifacting
Target: playbooks/creative-and-media/audio-and-video/podcasts-and-interview-shows.md
Rule: Applying strict peak normalization (-1.0 dBTP) without prior dynamic range compression on a highly dynamic vocal track causes the quiet sections to remain inaudible. Fix: Apply multi-band compression or manual vocal riding to level the dynamic range before the final peak normalization stage.
Source Context: mastering a podcast interview recorded with varying microphone distances.
Evidence: The final export meets the -1.0 dBTP requirement, but listeners still complain they can't hear the guest over the host's laughter.
