# Candidate: Unhandled Storage Quota
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Wrap `localStorage.setItem` in try-catch blocks to prevent application crashes when the browser disk is full or the user is in strict Private Browsing mode.
Source Context: Client-side analytics batching
Evidence: The entire application white-screened on an older iPhone because `localStorage` threw a `QuotaExceededError`.
