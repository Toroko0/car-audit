# Candidate: WebGL Texture Memory Leak
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Explicitly call `gl.deleteTexture()` and `gl.deleteBuffer()` when destroying WebGL scenes, as JavaScript garbage collection does not free GPU memory.
Source Context: 3D product configurator
Evidence: The browser tab crashed after customizing 10 products because the GPU VRAM filled up with orphaned high-resolution texture maps.
