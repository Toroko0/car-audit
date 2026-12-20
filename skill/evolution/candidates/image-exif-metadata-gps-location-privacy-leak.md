# Candidate: Unstripped EXIF Metadata Exposes GPS Coordinates and Camera PII

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Media processing pipelines must explicitly strip EXIF, IPTC, and XMP metadata from uploaded user photos and videos after orienting pixels to prevent exposure of sensitive location GPS data and device fingerprints.
Source Context: User profile image and attachment storage pipeline
Evidence: Publicly accessible user photos contain high-precision GPS coordinates embedded in EXIF metadata tags.
