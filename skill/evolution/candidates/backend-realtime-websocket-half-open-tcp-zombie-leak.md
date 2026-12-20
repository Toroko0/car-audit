# Candidate: WebSocket Half-Open TCP Connection Zombie Socket Leak

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Failing to send periodic ping/pong control frames allows silent network disconnections to stay open indefinitely on the server. Send ping frames every 30s and reap sockets missing pong responses.
Source Context: Real-time WebSocket server heartbeat manager
Evidence: Un-reaped zombie WebSocket connections accumulated over days, reaching max file descriptor limits.
