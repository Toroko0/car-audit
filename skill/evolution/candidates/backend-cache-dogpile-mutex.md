# Candidate: Missing Cache Rebuild Mutex
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use a distributed lock to ensure only a single background thread rebuilds an expensive cache entry when it expires.
Source Context: Global statistics leaderboard
Evidence: When the leaderboard cache expired, 50 background workers simultaneously executed a 2 minute analytical query.
