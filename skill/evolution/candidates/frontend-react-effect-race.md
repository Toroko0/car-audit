# Candidate: Async Effect Race Condition
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use an `ignore` flag inside the `useEffect` cleanup function to discard stale asynchronous responses and prevent race conditions.
Source Context: Data fetching on prop change
Evidence: The user quickly clicked Profile A then Profile B. Profile A's slow network request resolved last, overwriting Profile B's data on the screen.
