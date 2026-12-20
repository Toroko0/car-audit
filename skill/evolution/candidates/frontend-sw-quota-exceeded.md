# Candidate: Service Worker Quota Limits
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Implement cache eviction policies (e.g., max entries, max age) in the Service Worker install phase to prevent hitting browser storage quotas.
Source Context: PWA offline asset caching
Evidence: The app stopped working entirely on mobile devices after caching 500MB of images, throwing a QuotaExceededError.
