# Candidate: Sample Rate Mismatch Causes Cumulative Timing and Pitch Drift

Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: Importing 44.1 kHz audio stems into a 48 kHz video session without resampling shifts duration and pitch by roughly 8.8 percent over time. Verify and convert every delivered stem to match the target project sample rate before alignment and final print.
Source Context: Multi-stem post-production audio delivery pipeline for broadcast and streaming video
Evidence: A 44.1 kHz asset played natively at 48 kHz runs 1.0884x faster and drifts over 5 minutes per hour of program length.
