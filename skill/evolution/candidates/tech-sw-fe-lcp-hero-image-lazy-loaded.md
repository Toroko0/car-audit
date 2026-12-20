# Candidate: Above-the-Fold Hero Image Marked Loading Lazy
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: When a page applies loading="lazy" to the above-the-fold hero image or Largest Contentful Paint element, the browser defers fetching until layout completes and degrades LCP; mark the primary LCP image eager with fetchpriority="high".
Source Context: Core Web Vitals audit
Evidence: Removing lazy loading on the hero banner cut LCP by over 600ms on mobile connections.
