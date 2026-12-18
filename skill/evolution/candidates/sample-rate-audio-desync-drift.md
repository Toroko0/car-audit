# Candidate: Sample Rate Audio Desync Drift
Target: playbooks/creative-and-media/audio-and-video/_index.md
Rule: Importing 44.1kHz audio recordings into a 48kHz video timeline without proper sample rate conversion causes cumulative lip-sync drift over long video playback durations. Fix: Resample all audio tracks to a uniform 48kHz sample rate using high-quality sinc interpolation prior to video timeline assembly.
Source Context: editing a 2-hour video podcast interview in a video editing suite.
Evidence: The speaker's audio lip-sync starts perfectly aligned at the beginning but drifts out of sync by over 1.5 seconds by the end of the video.
