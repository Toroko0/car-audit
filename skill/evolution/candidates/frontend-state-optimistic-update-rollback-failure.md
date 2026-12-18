# Candidate: Optimistic UI Mutation Rollback State Corruption

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Applying optimistic UI updates without storing a pre-mutation snapshot causes permanent state desynchronization if the backend API mutation fails. Capture pre-mutation state snapshots to restore UI state on failure.
Source Context: React Query / SWR optimistic mutation hook
Evidence: Toggling item favorite status offline failed on server but UI remained visually favorited until page refresh.
