# Candidate: WebSocket Unbounded Inbound Message Memory Exhaustion

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Accepting arbitrary inbound WebSocket message frame sizes allows malicious clients to crash server instances with large payload allocations. Set explicit max payload size bounds on WebSocket servers.
Source Context: WebSocket inbound frame parser and server config
Evidence: Client sending 50MB WebSocket frame triggered memory allocation spike and OOM process kill.
