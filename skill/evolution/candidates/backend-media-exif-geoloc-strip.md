# Candidate: User Upload Image EXIF GPS Location Metadata Leak

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Serving user-uploaded images without stripping EXIF metadata leaks sensitive GPS coordinates and camera hardware identifiers to public callers. Strip all EXIF and metadata headers during image post-processing.
Source Context: Image upload processing and thumbnail pipeline
Evidence: Downloaded user profile avatar contained raw EXIF GPS coordinates in header bytes.
