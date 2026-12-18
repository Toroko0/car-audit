# Candidate: Unhandled Context Loss
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Listen for the `webglcontextlost` event and gracefully halt rendering, then listen for `webglcontextrestored` to rebuild shaders and textures.
Source Context: 3D WebGL renderer
Evidence: The 3D model turned into a black box permanently when the OS temporarily reallocated GPU resources to another application.
