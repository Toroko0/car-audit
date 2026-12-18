# Candidate: Cross-Slot Operation Error
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Use Hash Tags (e.g., {user123}:profile) to ensure all keys involved in a multi-key operation or Lua script are hashed to the same Redis cluster slot.
Source Context: Redis Cluster multi-key transaction
Evidence: A Lua script attempting to atomically move a token between two sets crashed with a CROSSSLOT error because the keys mapped to different nodes.
