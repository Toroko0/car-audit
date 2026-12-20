# Candidate: WebSocket Reconnection Backoff Thundering Herd Server Spike

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Implementing client WebSocket reconnection loops using fixed intervals without randomized jitter causes thundering herd reconnection storms on server restarts. Add full randomized jitter to client reconnect delays.
Source Context: Client-side WebSocket connection reconnect loop manager
Evidence: Server restart triggered 20,000 simultaneous reconnect requests at exact 5-second intervals, crashing auth service.
