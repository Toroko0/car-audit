# Candidate: Browser LocalStorage Uncaught QuotaExceededError
Target: playbooks/technology/software/frontend/browser-apis-and-storage.md
Rule: Calling localStorage setItem without try-catch fails on private browsing or full storage devices and halts app initialization. Wrap writes in error handling with safe eviction or in-memory fallback.
Source Context: Client-side browser state persistence
Evidence: Mobile Safari users hit a blank screen when cached session payload exceeds quota.
