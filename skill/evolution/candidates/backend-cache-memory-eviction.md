# Candidate: Redis Default OOM
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Configure Redis maxmemory-policy to allkeys-lru or volatile-lru for cache workloads to prevent OOM errors.
Source Context: Redis caching cluster
Evidence: Redis ran out of memory and refused new writes because the default eviction policy was noeviction.
