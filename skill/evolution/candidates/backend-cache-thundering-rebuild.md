# Candidate: Thundering Herd Rebuild
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Implement cache-aside mutex locks (dogpiling protection) so only the first request hitting a MISS initiates the expensive database query.
Source Context: Expensive dashboard analytics
Evidence: The cache expired at noon, and 500 concurrent users hit the DB instantly, crashing the analytics replica.
