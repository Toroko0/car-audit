# Candidate: Media Upload Pipelines Trusting File Extensions Over Magic Bytes
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Accepting uploaded images or documents solely by filename extension or client Content-Type header allows disguised executables or malformed payloads into storage and transcoding workers. Inspect file magic bytes server-side, enforce strict size and pixel limits, and re-encode untrusted media before serving.
Source Context: user binary media ingestion service
Evidence: Renamed scripts bypass extension-only allowlists and trigger parser crashes or stored content-type confusion when served directly.
