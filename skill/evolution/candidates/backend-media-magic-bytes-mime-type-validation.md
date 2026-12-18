# Candidate: File Upload Extension MIME Type Spoofing Magic Bytes Bypass

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Validating uploaded media files by checking filename extension or Content-Type headers allows disguised executable payloads to bypass file filters. Validate magic byte signatures against expected file format standards.
Source Context: Media upload file validation handler
Evidence: Renaming an executable binary to .mp4 bypassed extension validation and reached internal media storage.
