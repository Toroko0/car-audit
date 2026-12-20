# Candidate: Optimistic UI Update Mutation Rollback Failure

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When applying an optimistic UI update, use immutable state operations rather than direct mutation; otherwise, the original state reference is lost, making it impossible to correctly rollback the UI state if the subsequent network request fails.
Source Context: Web application network optimistic updates
Evidence: A failed network request left the UI in a mutated state rather than reverting, because the previous state snapshot was modified in place.
