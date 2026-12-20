# Candidate: Cache Split Brain
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Ensure properly configured quorum sizes in cache clustering (e.g., Redis Sentinel) to prevent network partitions from creating two active primaries.
Source Context: High availability caching layer
Evidence: A network blip caused both data centers to elect a primary Redis node, leading to massive data inconsistency upon reconnection.
