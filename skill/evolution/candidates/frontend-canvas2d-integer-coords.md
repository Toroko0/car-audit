# Candidate: Sub-Pixel Rendering Overhead
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use `Math.floor()` or bitwise OR (`| 0`) to round coordinates to integers when drawing images to the canvas to prevent expensive sub-pixel anti-aliasing calculations.
Source Context: 2D Canvas game rendering
Evidence: Rendering the tilemap was sluggish because drawing images on floating-point coordinates forced the browser to perform heavy interpolation.
