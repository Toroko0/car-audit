# Candidate: Lua Script Blocking
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Ensure Redis Lua scripts execute in under 1ms, as they block the entire single-threaded event loop for all other clients.
Source Context: Custom rate limiting script
Evidence: A complex Lua script analyzing history blocked Redis for 500ms, timing out all web requests.
