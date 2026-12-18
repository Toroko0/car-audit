# Candidate: Out of Order Invalidation
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use logical clocks, version numbers, or defer cache invalidations until strictly after the database transaction commits to prevent race conditions.
Source Context: Database caching middleware
Evidence: A thread invalidated the cache before the DB commit finished. Another thread fetched the stale DB data and repopulated the cache indefinitely.
