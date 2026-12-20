# Candidate: Cache Search Stampede XFetch
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Implement probabilistic early expiration or distributed locking when refreshing high-traffic cache keys.
Source Context: High-throughput caching middleware and database layer
Evidence: Key expiration caused 10k concurrent requests to miss cache and overload database.
