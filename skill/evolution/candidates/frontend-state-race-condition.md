# Candidate: API Response Race Condition
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use abort controllers or monotonically increasing sequence IDs to ignore stale network responses in concurrent UI flows.
Source Context: Search autocomplete dropdown
Evidence: Typing quickly caused the results for "a" to overwrite the results for "app" because the first request was slower.
