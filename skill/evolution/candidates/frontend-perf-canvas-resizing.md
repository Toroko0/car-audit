# Candidate: High-Frequency Canvas Resizing
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Debounce window resize events before adjusting canvas internal dimensions, as modifying canvas dimensions wipes the drawing buffer synchronously.
Source Context: Responsive charting library
Evidence: Resizing the browser window caused severe jank because the canvas buffer was re-allocated 60 times per second.
