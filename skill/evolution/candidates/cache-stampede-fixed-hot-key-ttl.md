# Candidate: Cache Stampedes Hit Origin DB Simultaneously on Hot Key Expiration
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Protect hot expiring cache keys with request coalescing, staggered TTL jitter, or stale-while-revalidate serving. When a popular key expires cleanly under peak traffic, hundreds of concurrent misses hammer the origin database at once.
Source Context: Read-heavy API serving homepage aggregates from a single Redis key with fixed TTL
Evidence: Origin CPU spiked briefly every hour on exact expiry boundaries; adding random TTL jitter and single-flight coalescing flattened load smoothly.
