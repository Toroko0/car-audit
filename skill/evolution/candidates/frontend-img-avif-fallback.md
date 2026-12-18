# Candidate: Missing Image Format Fallback
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use the `<picture>` element with `<source>` tags to serve next-gen formats (WebP, AVIF) while always providing a standard JPEG/PNG fallback.
Source Context: Modern image format integration
Evidence: Older Safari users saw broken image icons everywhere because the site exclusively served `.avif` files without a fallback.
