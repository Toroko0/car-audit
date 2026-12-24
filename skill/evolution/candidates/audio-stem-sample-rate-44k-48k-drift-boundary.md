# Candidate: Audio Stem Export Mismatch Between 44.1 kHz and 48 kHz

Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: Exporting music or dialogue stems at 44.1 kHz for a 48 kHz video timeline without resampling shifts pitch and causes progressive timing drift reaching several minutes per hour. Lock project sample rate to 48 kHz at session start and verify every delivered stem header matches before handoff.
Source Context: Post-production audio handoff delivering multi-stem mixes for long-form video assembly
Evidence: A 44.1 kHz file interpreted as 48 kHz runs roughly 8.8 percent fast, separating audio sync from picture over extended timelines.
