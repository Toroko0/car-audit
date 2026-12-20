# Candidate: EXIF GPS Metadata Privacy Leakage
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Strip EXIF and XMP metadata (specifically GPS coordinates and device serial numbers) from user-uploaded images before serving them publicly to protect users from stalking and doxing.
Source Context: Social media or dating application photo upload pipeline
Evidence: Original user photos were served directly from S3, allowing third parties to extract EXIF GPS coordinates and determine the exact home addresses of the users.