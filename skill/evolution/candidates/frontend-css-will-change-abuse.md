# Candidate: Will-Change Memory Exhaustion
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use the will-change CSS property sparingly and remove it after the animation completes; overusing it consumes massive GPU memory.
Source Context: Global stylesheet optimizations
Evidence: Applying will-change: transform to all list items crashed the browser tab on low-end phones due to GPU VRAM exhaustion.
