# Candidate: Infinite Render Loop
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Never update a state variable inside a `useEffect` that is also listed in that effect's dependency array without a strict conditional exit.
Source Context: Component synchronization hook
Evidence: The browser tab crashed immediately upon loading because the effect updated an object, generating a new reference, triggering the effect infinitely.
