# Candidate: Non-Integer Audio Resampling Triggers High-Frequency Aliasing Artifacts

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Audio transcoding pipelines resampling between non-integer sample rates must configure polyphase anti-aliasing low-pass filters to prevent high-frequency spectral foldover distortion in downsampled audio outputs.
Source Context: Multi-bitrate podcast audio processing pipeline
Evidence: Downsampling 96kHz master audio files to 44.1kHz using linear interpolation produces harsh metallic aliasing noise in voice recordings.
