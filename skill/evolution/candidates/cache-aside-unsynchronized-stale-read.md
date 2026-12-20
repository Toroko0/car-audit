# Candidate: Cache Aside Unsynchronized Stale Read
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Atomically invalidate or update corresponding cache keys immediately following database mutations to prevent serving stale records to users.
Source Context: Application service layer handling database updates and caching
Evidence: Users continued viewing outdated pricing information for 2 hours after a catalog update because the cache key was not invalidated on database commit.
