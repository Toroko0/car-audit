# Candidate: Delayed Hero Image LCP
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use <link rel="preload"> for LCP (Largest Contentful Paint) hero images to prioritize them in the browser network queue.
Source Context: E-commerce product page
Evidence: The hero image loaded last because it was dynamically injected by JavaScript, tanking the LCP score.
