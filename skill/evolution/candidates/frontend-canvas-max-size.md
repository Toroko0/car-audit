# Candidate: Maximum Canvas Dimensions
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Cap HTML5 Canvas dimensions to safe limits (e.g., 4096x4096px) and handle `null` context returns, as mobile browsers will silently fail on massive canvases.
Source Context: Image cropping utility
Evidence: Attempting to load a 12-megapixel photo directly into a canvas failed silently on iOS Safari, resulting in a blank white screen.
