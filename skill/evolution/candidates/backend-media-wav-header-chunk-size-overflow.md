# Candidate: Audio WAV Header RIFF Chunk Size Integer Overflow

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Processing WAV audio files exceeding 4GB without RF64 header extensions overflows 32-bit chunk size headers and corrupts audio parsers. Validate file size against RIFF header chunk size before streaming audio buffers.
Source Context: Audio file ingestion and format validation pipeline
Evidence: Large 5GB WAV recording overflowed 32-bit RIFF chunk size and failed audio playback parsing.
