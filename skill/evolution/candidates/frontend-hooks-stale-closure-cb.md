# Candidate: Stale Closure in Callbacks
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use functional state updates or refs when accessing state inside debounced functions or event listeners to avoid stale closures.
Source Context: Debounced search input handler
Evidence: The search request fired with an empty string because the debounced function captured the initial component state.
