# Candidate: Stem Export Default Sample Rate Drift Trap

Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: When audio stems are exported using workstation default sample rates without locking delivery spec to forty-eight kilohertz for video sync, subtle playback clock mismatch causes gradual dialogue and effects drift over long reels. Lock session rate and stamp file headers before bounce.
Source Context: Generic film or game post-production multi-stem audio handoff pipeline
Evidence: Observed in post-production conform checks where mismatched default export rates produced progressive lip-sync offset across long sequences.
