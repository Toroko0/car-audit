# Candidate: Image Decoding Blocking Thread
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use createImageBitmap() to decode images asynchronously off the main thread before drawing them to a canvas.
Source Context: Canvas game asset loading
Evidence: The UI froze for a full second while a massive sprite sheet was decoded synchronously during drawImage().
