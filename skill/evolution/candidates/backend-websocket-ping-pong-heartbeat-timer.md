# Candidate: WebSocket Idle Reverse Proxy Disconnect
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Failing to send periodic WebSocket ping frames causes intermediate reverse proxies to silently drop idle connections -> Implement bi directional ping pong heartbeat timers with active termination.
Source Context: Real time notification server maintaining idle WebSocket client connections
Evidence: Reverse proxies drop TCP connections after 60 seconds of inactivity without sending TCP FIN or WebSocket Close frames
