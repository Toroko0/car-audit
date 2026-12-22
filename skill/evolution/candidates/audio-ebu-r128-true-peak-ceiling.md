# Candidate: Normalize Broadcast Masters to -23 LUFS with a -1 dBTP True Peak Ceiling
Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: Measure integrated loudness with an ITU-R BS.1770 / EBU R 128 meter targeting -23 LUFS (±1 LU for live) and cap true peak at -1 dBTP using oversampled metering; sample-peak meters miss inter-sample peaks that clip during lossy encoding or playback conversion.
Source Context: Broadcast and streaming audio mastering export QA
Evidence: Audio hitting 0 dBFS on sample-peak meters can exceed 0 dBTP after AAC or MP3 reconstruction, producing audible clipping.
