# Candidate: Uncancelled Animation Frames
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always store the integer ID returned by requestAnimationFrame and call cancelAnimationFrame during component teardown.
Source Context: Interactive particle background
Evidence: The CPU stayed at 100% even after the user navigated away because the recursive animation loop was never halted.
