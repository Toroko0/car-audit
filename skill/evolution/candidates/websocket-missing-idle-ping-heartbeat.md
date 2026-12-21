# Candidate: WebSocket Client Missing Idle Ping Heartbeat
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Assuming quiet WebSocket connections stay healthy lets load balancers and carrier NATs close idle sockets silently without firing disconnect callbacks. Send periodic ping-pong heartbeats and reconnect with backoff on miss.
Source Context: Real-time client WebSocket transport
Evidence: Dashboard stays showing connected state while receiving zero live event updates.
