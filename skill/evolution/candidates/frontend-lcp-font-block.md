# Candidate: Web Font Blocking LCP
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Preload critical web fonts and use `font-display: swap` to ensure text-based LCP elements paint immediately using fallback fonts.
Source Context: Typography-heavy landing page
Evidence: The main headline was invisible for 2.5 seconds (FOIT) while the custom web font downloaded, ruining the LCP metric.
