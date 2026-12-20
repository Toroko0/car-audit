# Candidate: Big Key Redis Latency
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Paginate or chunk large datasets instead of storing massive JSON blobs in a single cache key to avoid blocking the Redis event loop.
Source Context: User permissions caching layer
Evidence: Fetching a 15MB serialized permissions object blocked all other Redis operations for 200 milliseconds.
