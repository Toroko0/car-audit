# Candidate: WebSocket Reconnect Thundering Herd
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Reconnecting WebSocket clients immediately upon connection drop causes server thundering herd crashes -> Apply randomized exponential backoff jitter on client reconnect logic.
Source Context: Frontend client application managing real time WebSocket connection lifecycle
Evidence: Server restart triggers tens of thousands of simultaneous client reconnect attempts crashing gateway instances
