# Candidate: Direct State Mutation
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always use immutable update patterns (or tools like Immer) when updating state to ensure React triggers re-renders.
Source Context: Deeply nested object update
Evidence: Directly pushing an item to an array did not update the UI because the reference equality check passed.
