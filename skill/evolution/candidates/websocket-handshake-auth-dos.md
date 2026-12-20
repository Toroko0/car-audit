# Candidate: WebSocket Handshake Auth DoS
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Perform authentication token validation during the initial WebSocket HTTP upgrade handshake rather than waiting for an incoming message, preventing unauthenticated connection slot exhaustion.
Source Context: Node.js WebSocket server handling real-time client connections
Evidence: Attackers opened 50,000 unauthenticated WebSocket connections that stayed open waiting for auth messages, exhausting the server's file descriptor limit and crashing legitimate traffic.
