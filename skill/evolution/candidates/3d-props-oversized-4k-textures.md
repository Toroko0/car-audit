# Candidate: 3D Texture Maps Packed at Uncompressed Maximum Resolution
Target: playbooks/creative-and-media/visual-and-design/3d-assets-and-motion-pipelines.md
Rule: Exporting tiny background props with 4K uncompressed PBR texture sets saturates GPU VRAM rapidly and stalls real-time frame rates on mobile or web targets. Size texture resolutions proportionally to on-screen pixel density and apply mipmapped block compression formats.
Source Context: real-time 3d webgl texture optimization
Evidence: Small scene props consume disproportionate memory budgets whenever texture resolution ignores viewing distance.
