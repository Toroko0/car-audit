# Candidate: Cache Search Write Through Invalidation
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Atomically invalidate cache keys upon database mutations to prevent serving stale records.
Source Context: Application service layer handling database updates
Evidence: Users viewed outdated pricing information for hours after catalog update.
