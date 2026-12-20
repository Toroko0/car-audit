# Candidate: Image Decompression Bomb
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Limit maximum image resolution before buffering image processing. Prevent memory exhaustion from decompression bombs.
Source Context: Avatar upload pipeline
Evidence: A zip bomb expanded to 10GB in memory, OOMing the container.
