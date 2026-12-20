# Candidate: Image Lazy Loading LCP Penalty

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Applying loading="lazy" to the Hero image or any above-the-fold image delays its fetch until the layout completes, severely degrading the Largest Contentful Paint score. Eagerly load critical above-the-fold images.
Source Context: Image Optimization
Evidence: A banner image at the top of the page loads significantly later because the browser deferred it as a lazy resource, causing the LCP metric to exceed 4 seconds.
