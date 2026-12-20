# Candidate: ResizeObserver Loop Limit Exceeded Console Error Loop

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Modifying element layout styles synchronously inside a ResizeObserver callback triggers ResizeObserver loop limit exceeded errors. Schedule layout mutations inside window.requestAnimationFrame().
Source Context: Responsive component container query observer
Evidence: Modifying container width in ResizeObserver callback flooded browser console with ResizeObserver loop limit errors.
