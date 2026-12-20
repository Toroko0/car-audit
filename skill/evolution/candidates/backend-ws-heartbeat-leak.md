# Candidate: WebSocket Ping/Pong Leak
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Close zombie connections by implementing application-level ping/pong heartbeats. Do not rely solely on TCP keepalive.
Source Context: Realtime dashboard WebSocket server
Evidence: Connections steadily increased over days due to dropped mobile connections without FIN packets.
