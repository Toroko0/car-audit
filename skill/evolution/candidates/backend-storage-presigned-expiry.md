# Candidate: Infinite Pre-Signed URLs
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Set strict, short expiration times (e.g., 15 minutes) on pre-signed object storage URLs used for downloads or uploads.
Source Context: Secure file sharing feature
Evidence: A leaked pre-signed URL allowed unauthorized access for months because it was generated with a 5-year expiration.
