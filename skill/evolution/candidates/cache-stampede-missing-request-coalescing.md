# Candidate: Hot Cache Key Expiration Triggers Origin Stampede
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Allowing a high-traffic cache entry to expire abruptly without single-flight request coalescing or stale-while-revalidate serving sends every concurrent miss directly to the origin database simultaneously. Use per-key coalescing locks and jittered TTLs to prevent cache stampedes.
Source Context: Distributed read-through cache layer serving hot catalog keys
Evidence: Synchronized expiration of a popular homepage key saturates database connections for several seconds every hour.
