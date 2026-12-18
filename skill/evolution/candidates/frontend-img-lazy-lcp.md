# Candidate: Lazy Loading LCP Image
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Never apply `loading="lazy"` or JavaScript-based lazy loading to hero images above the fold, as it delays discovery and ruins the LCP Web Vital.
Source Context: Homepage hero banner
Evidence: The Largest Contentful Paint took 4 seconds because the browser waited for the DOM layout to finish before requesting the hero image.
