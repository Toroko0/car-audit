# Candidate: CSS Will-Change Layer Memory Bloat

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Overusing the CSS `will-change` property forces the browser to create excessive compositor layers, leading to massive memory bloat and potential crashes on low-end devices. Use `will-change` sparingly and remove it after the animation completes.
Source Context: CSS Animations
Evidence: Setting `will-change: transform` on hundreds of list items allocates heavy GPU memory for each element, leading to out-of-memory browser tab crashes.
