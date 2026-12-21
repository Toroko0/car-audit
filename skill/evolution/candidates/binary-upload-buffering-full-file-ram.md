# Candidate: Binary Upload Pipeline Buffering Full File in RAM
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Loading incoming user video or archive uploads wholly into process memory crashes small container replicas under concurrent large uploads. Stream chunks directly to object storage with strict size caps.
Source Context: Backend media upload ingestion service
Evidence: Single large customer export triggers out-of-memory kills across the API worker pod.
