# Candidate: Missing IndexedDB Quota Fallback
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Handle QuotaExceededError exceptions gracefully by triggering an LRU eviction of cached data rather than crashing the application.
Source Context: Image caching layer
Evidence: The app became completely unresponsive on a low-storage mobile device because the IndexedDB write threw an unhandled exception.
