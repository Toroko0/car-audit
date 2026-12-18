# Candidate: Orphaned Multipart Uploads
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Configure object storage lifecycle rules to automatically abort and clean up incomplete multipart uploads to save costs.
Source Context: Large video upload pipeline
Evidence: AWS S3 billing spiked due to terabytes of invisible, unfinished multipart upload fragments stored indefinitely.
