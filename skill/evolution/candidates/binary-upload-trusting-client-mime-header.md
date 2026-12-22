# Candidate: Binary Upload Trusting Client MIME Header
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Accepting uploaded files based solely on filename extensions or client-supplied Content-Type headers lets malformed or spoofed binaries enter processing pipelines; inspect file magic bytes server-side and enforce maximum decoded dimensions before processing.
Source Context: Media upload transcoding backend worker
Evidence: A renamed script disguised with an image extension triggered decoder errors until magic-byte sniffing was enabled before queueing.
