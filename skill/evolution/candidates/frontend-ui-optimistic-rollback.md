# Candidate: Optimistic UI Rollback Failure
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Cache the previous state locally and revert deterministically if an optimistic mutation fails.
Source Context: Like button toggle
Evidence: The UI showed a Liked state even after the network request returned a 500.
