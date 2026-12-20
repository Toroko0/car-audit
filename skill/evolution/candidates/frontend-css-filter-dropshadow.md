# Candidate: Drop-Shadow Filter Jank
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Prefer box-shadow over filter: drop-shadow() for simple rectangular elements, as filters are heavily CPU-bound and cause animation jank.
Source Context: Card hover effects
Evidence: Scrolling a list of cards stuttered on mobile because the browser struggled to recalculate the drop-shadow filter.
