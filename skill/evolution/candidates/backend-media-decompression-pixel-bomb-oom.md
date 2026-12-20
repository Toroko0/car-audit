# Candidate: Image Decompression Pixel Bomb Heap Memory Exhaustion

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Allocating image buffers based solely on compressed file size allows small pixel bombs to crash workers during decoding. Validate image dimensions using header metadata limits before full frame decoding.
Source Context: Image resizing and transformation service worker
Evidence: Uploading a 500KB PNG pixel bomb triggered 10GB memory allocation and OOM killed worker container.
