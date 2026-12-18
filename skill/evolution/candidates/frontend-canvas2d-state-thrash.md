# Candidate: Context State Thrashing
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Group canvas drawing operations by color or style to minimize expensive `fillStyle` or `strokeStyle` context changes.
Source Context: Canvas 2D particle system
Evidence: Framerate dropped to 20fps because the render loop changed the fill color back and forth 5,000 times per frame.
