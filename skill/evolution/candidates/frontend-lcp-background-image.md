# Candidate: CSS Background Image Delay
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid using CSS `background-image` for LCP elements; use an `<img>` tag with `fetchpriority="high"` so the browser preload scanner can discover it immediately.
Source Context: Hero banner styling
Evidence: The browser didn't start downloading the hero image until the CSS was fully parsed and applied, tanking the LCP score.
