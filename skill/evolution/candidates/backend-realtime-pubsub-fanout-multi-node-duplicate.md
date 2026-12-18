# Candidate: Redis PubSub Multi-Node Message Duplicate Broadcast

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Subscribing to Redis PubSub channels on multiple WebSocket cluster nodes without tracking connection-local socket IDs broadcasts duplicate messages to multi-tab users. Key pubsub socket delivery on unique connection session tokens.
Source Context: Redis PubSub real-time message fanout cluster layer
Evidence: User with two browser tabs received identical message 4 times because both server nodes forwarded the pubsub event.
