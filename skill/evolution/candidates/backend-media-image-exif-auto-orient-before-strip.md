# Candidate: Stripped EXIF Orientation Image Rotation
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Stripping EXIF metadata during image resizing without auto orienting pixels causes rotated output images -> Apply auto orient transformation before stripping metadata from uploaded images.
Source Context: Image thumbnail processing pipeline resizing mobile camera uploads
Evidence: Mobile photos taken in portrait mode display sideways after thumbnail generation strips EXIF orientation tags
