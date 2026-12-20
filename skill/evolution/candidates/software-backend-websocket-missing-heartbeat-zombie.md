# Candidate: WebSocket Connections Leaking Without Heartbeat
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Maintaining WebSocket connections without application-level ping-pong heartbeats leaves half-open TCP sockets from dropped mobile clients consuming memory indefinitely. Send periodic ping frames and terminate connections that miss two consecutive pongs.
Source Context: Real-time WebSocket server management
Evidence: Server file descriptors and session maps grow monotonically as clients disconnect without sending TCP FIN packets
