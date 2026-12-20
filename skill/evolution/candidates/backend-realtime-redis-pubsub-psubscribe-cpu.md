# Candidate: Redis PSUBSCRIBE Pattern Matching CPU Hotspot

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Using wildcard pattern subscriptions PSUBSCRIBE with thousands of active rooms forces Redis to evaluate glob pattern regexes against every published message. Prefer explicit channel subscriptions SUBSCRIBE with room ID keys.
Source Context: Redis PubSub room channel subscription router
Evidence: Redis CPU usage hit 100% when 50,000 active sockets used pattern matching subscriptions across channels.
