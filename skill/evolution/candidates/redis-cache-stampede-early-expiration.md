# Candidate: Redis Cache Stampede Early Expiration
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Implement probabilistic early expiration or distributed locking when refreshing high-traffic cache keys to prevent simultaneous cache stampede database overloads.
Source Context: High-throughput caching middleware and database layer
Evidence: When a popular product cache key expired, 10,000 concurrent requests missed the cache simultaneously and queried the database, spiking CPU to 100% and taking down the service.
