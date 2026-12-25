# Candidate: Repeated Dithering Across Intermediate Audio Exports

Target: playbooks/creative-and-media/audio-and-video/sound-design-and-mixing-workflows.md
Rule: When mixers leave default dither enabled on intermediate stem bounces before final mastering, cumulative low-level noise builds up across successive passes and raises the quiet-passage floor. Export internal stems in floating-point format without dither and apply dither strictly once during final bit-depth reduction.
Source Context: Audio engineer bouncing dialogue and music stems between editing and mastering stages
Evidence: Repeated quantization noise addition compounds irreversibly during multi-stage digital signal processing.
