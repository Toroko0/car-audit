# Candidate: Hot Shard Bottleneck
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Distribute massive global sets across multiple keys or utilize client-side caching to prevent a single hot shard from bottlenecking the Redis cluster.
Source Context: Global application config cache
Evidence: One Redis node hit 100% CPU while the other 9 sat at 5% because every single web request fetched the same global feature flag key.
