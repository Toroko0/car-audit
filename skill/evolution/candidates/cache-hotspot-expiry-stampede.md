# Candidate: Cache Expiry Stampede on High-Traffic Key
Target: playbooks/technology/software/data/caching-and-search.md
Rule: When a heavily read cache key expires without jitter or single-flight coalescing, simultaneous misses overwhelm backend stores; add randomized TTL jitter and coalesce concurrent recomputations per key.
Source Context: Traffic spike causing brief database saturation every hour on the exact minute a key expired
Evidence: Adding single-flight request locking with 10 percent TTL jitter smoothed database load flat.