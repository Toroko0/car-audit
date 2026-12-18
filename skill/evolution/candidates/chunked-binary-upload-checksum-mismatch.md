# Candidate: Chunked Multipart Upload Lacks Per-Chunk Integrity Validation

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Resumable binary upload pipelines must calculate and verify cryptographic MD5 or SHA-256 checksums per chunk prior to assembly to prevent silent byte corruption or out-of-order slice stitching.
Source Context: Distributed large file upload service
Evidence: Network packet drops during multi-part upload result in corrupted video files passing storage assembly without error detection.
