# Candidate: Volatile-LRU on Persistent Data
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Never mix persistent queues/sessions with volatile cache keys in the same Redis database if relying on LRU eviction policies, or the persistent data will be deleted.
Source Context: Shared Redis instance
Evidence: User sessions were randomly deleted because the instance hit maxmemory and the allkeys-lru policy evicted them.
