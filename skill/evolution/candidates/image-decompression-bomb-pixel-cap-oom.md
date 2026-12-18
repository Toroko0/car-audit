# Candidate: Unbounded Image Pixel Decompression Triggers Memory Exhaustion OOM

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Image processing pipelines must validate header dimensions (width * height) and set explicit pixel allocation limits before decoding raw bitmap frames to prevent small compressed images (decompression bombs) from exhausting host memory.
Source Context: Image thumbnail resizing and transformation worker service
Evidence: Worker process killed by kernel out-of-memory killer when decoding a 500KB PNG file that expands to 4 gigabytes of raw bitmap memory.
