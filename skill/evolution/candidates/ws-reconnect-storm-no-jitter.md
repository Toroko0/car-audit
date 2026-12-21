# Candidate: WebSocket Reconnect Storm Without Jitter
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: When disconnected clients retry on a fixed timer after a server restart, simultaneous reconnects overwhelm the fresh node immediately; use exponential backoff with randomized jitter on client reconnect loops.
Source Context: Realtime chat backend struggling to recover cleanly after a brief load-balancer reset
Evidence: Adding randomized jitter across reconnect attempts flattened recovery traffic spikes.