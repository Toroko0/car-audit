# Candidate: Binary Transcoding Pipelines Missing Pixel Bomb Decompression Caps
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Decoding untrusted compressed images strictly after checking encoded byte size lets tiny multi-gigapixel decompression bombs exhaust worker RAM and crash image-processing pods. Enforce hard decoded width, height, and total pixel limits before allocating image buffers.
Source Context: image upload transcoding worker
Evidence: Small crafted PNG payloads trigger sudden out-of-memory kills when decoders inspect only file size rather than pixel dimensions.
