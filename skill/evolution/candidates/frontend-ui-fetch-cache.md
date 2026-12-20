# Candidate: Aggressive Browser Fetch Cache
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Append cache-busting headers or timestamps to API fetch requests for rapidly changing data to bypass aggressive browser disk caches.
Source Context: Real-time stock ticker polling
Evidence: Safari returned HTTP 200 (disk cache) for polling requests, showing stale prices for 5 minutes.
