# Candidate: Local Cache Drift
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use a distributed cache (e.g., Redis) or a pub/sub invalidation mechanism when running multiple instances to prevent local memory drift.
Source Context: In-memory Node.js cache
Evidence: Users saw different configurations depending on which load-balanced container served their request.
