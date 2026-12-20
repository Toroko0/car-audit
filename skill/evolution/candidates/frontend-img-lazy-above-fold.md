# Candidate: Lazy Loading Above the Fold
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Never apply `loading="lazy"` to LCP (Largest Contentful Paint) hero images above the fold, as it delays the browser's critical fetch scanner.
Source Context: Homepage hero banner
Evidence: The LCP metric degraded by 1.5 seconds because the browser deferred loading the critical hero image until the layout phase.
