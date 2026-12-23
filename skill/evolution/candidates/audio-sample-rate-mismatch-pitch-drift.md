# Candidate: Mixing Broadcast Audio At Wrong Sample Rate Causes Cumulative Drift

Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: Importing 44.1 kHz production audio stems into a 48 kHz video timeline without proper sample-rate conversion causes gradual pitch shift and cumulative lip-sync drift across long-form edits. Lock project sample rates to delivery specification before import and verify sync at both head and tail markers.
Source Context: Post-production audio mixing pipeline preparing stems for broadcast video delivery
Evidence: Broadcast technical recommendations specify standardized 48 kHz digital audio sample rates to preserve synchronization with video frames.
