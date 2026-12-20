# Candidate: Stale Initial State Injection
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure that components re-initialize or update their internal state if the externally provided initial prop changes significantly.
Source Context: Edit profile modal
Evidence: Opening the edit modal for User B displayed User A details because the internal form state did not reset.
