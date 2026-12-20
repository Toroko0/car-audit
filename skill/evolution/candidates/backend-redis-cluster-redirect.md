# Candidate: MOVED Redirect Storm
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use cluster-aware Redis clients that actively cache the cluster topology to avoid suffering MOVED redirect latency penalties on every request.
Source Context: Redis client configuration
Evidence: Cache latency spiked by 50ms per request because a naive client routed all traffic to one node, which then redirected the client to the correct shards.
