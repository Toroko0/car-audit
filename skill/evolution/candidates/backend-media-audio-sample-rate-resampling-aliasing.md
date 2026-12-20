# Candidate: Audio Resampling Sample Rate Converter Aliasing Distortion

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Downsampling high-frequency audio files without applying anti-aliasing low-pass filters introduces audible high-frequency noise artifacts. Apply explicit anti-aliasing low-pass filters during audio resampling.
Source Context: Audio transcoding and speech-to-text pre-processing pipeline
Evidence: Downsampled 96kHz audio produced harsh high-frequency distortion artifacts in speech recognition parser.
