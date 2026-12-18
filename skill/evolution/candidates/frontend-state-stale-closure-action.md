# Candidate: Stale Closure in Actions
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use the `get()` function provided by state management libraries inside asynchronous actions instead of referencing state variables from the outer closure.
Source Context: Zustand async action
Evidence: The API call sent the old pagination cursor because the `fetchNextPage` function captured the state variable at the time it was bound.
