# Candidate: Silent Transaction Abort
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always attach `onerror` and `onabort` event handlers to IndexedDB transactions to catch and handle disk quota or schema constraint errors.
Source Context: Offline data synchronization
Evidence: The application silently failed to save user progress because a unique constraint violation aborted the transaction without logging an error.
