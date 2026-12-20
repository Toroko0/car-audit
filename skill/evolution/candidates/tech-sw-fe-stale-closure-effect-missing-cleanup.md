# Candidate: Async Effect Updating State After Component Unmount
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When a UI effect starts a fetch or timer without an AbortController or cleanup flag, rapid route changes resolve out-of-order responses onto stale state; pass an AbortSignal and ignore aborted or superseded responses.
Source Context: Frontend state race-condition review
Evidence: Fast tab switching rendered previous tab data when slower earlier responses resolved last.
