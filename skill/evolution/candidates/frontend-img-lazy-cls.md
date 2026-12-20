# Candidate: Missing Dimensions on Lazy Images
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always provide explicit `width` and `height` attributes (or CSS aspect ratios) on lazy-loaded images to prevent severe layout shifts when they finally render.
Source Context: Infinite scroll image gallery
Evidence: As the user scrolled down, the page violently jumped around because the lazy-loaded images had no reserved space before rendering.
