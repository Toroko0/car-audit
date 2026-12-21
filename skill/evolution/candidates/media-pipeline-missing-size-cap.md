# Candidate: Media Upload Pipelines Process Arbitrary User Files Without Size Caps
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Enforce strict maximum upload byte limits, content-type sniffing, and processing timeouts before passing user media to transcoders or image decoders. Unbounded uploads enable decompression bombs and exhaust worker memory rapidly.
Source Context: Backend image-resize service accepting arbitrary multipart uploads straight into decoders
Evidence: A single oversized image stalled worker pools and spiked memory; adding gateway byte caps and decoder timeouts protected service availability.
