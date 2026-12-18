# Candidate: Careless skipWaiting()
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Only invoke `skipWaiting()` in the Service Worker if the new code is fully backwards compatible with the currently active open client tabs.
Source Context: Service worker update lifecycle
Evidence: Calling `skipWaiting()` instantly activated the new worker, crashing the open React app because the API caching logic radically changed.
