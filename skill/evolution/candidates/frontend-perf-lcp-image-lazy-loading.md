# Candidate: LCP Above-the-Fold Image Lazy Loading Performance Regression

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Adding loading=lazy to above-the-fold hero images delays Largest Contentful Paint by deferring image fetch until layout calculation. Remove loading=lazy and add preloads for LCP images.
Source Context: Web page hero image component renderer
Evidence: Adding loading=lazy to hero banner delayed LCP metric from 1.8s to 4.2s on mobile 4G network.
