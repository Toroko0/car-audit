# Candidate: Synchronous Storage Blocking
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Avoid reading or writing massive objects (e.g., > 1MB) to `localStorage`, as it is a synchronous API that blocks the main thread.
Source Context: Offline data caching
Evidence: Saving the 5MB offline dictionary to local storage froze the UI for 200ms every time the user typed a word.
