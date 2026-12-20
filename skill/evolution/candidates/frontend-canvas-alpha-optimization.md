# Candidate: Opaque Canvas Optimization
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Pass `{ alpha: false }` to `getContext()` if the canvas does not require transparency, allowing the browser to optimize compositing.
Source Context: Full-screen WebGL game
Evidence: The game dropped frames constantly on mobile because the browser compositing engine was unnecessarily blending the canvas with the background.
