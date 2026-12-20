# Candidate: Missing Stale Data Fallback
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Serve slightly stale cached data to users (Stale-While-Revalidate) if the backend database query times out during a cache rebuild.
Source Context: Dashboard analytics cache
Evidence: Users saw a blank error screen instead of slightly old data because the heavy database query failed during the cache miss.
