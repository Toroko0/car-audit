# Candidate: 64-Bit MP4 Atom Size Calculation Causes Integer Overflow Buffer Read

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: MP4 container metadata parsers must validate extended 64-bit atom header sizes against actual file bounds before allocating memory buffers to prevent integer wrapping and out-of-bounds memory reading.
Source Context: Streaming media header extraction and fast-start moov atom parser
Evidence: Malformed MP4 files specifying 64-bit atom lengths of 0xFFFFFFFFFFFFFFFF trigger numeric integer wrapping to a zero-byte allocation followed by process crashes.
