# Candidate: WebSocket Heartbeat Missing Half-Open Detection
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Relying solely on TCP close events fails to detect silent mobile or proxy drops, leaking server connection slots and stalling client UIs; send periodic ping-pong heartbeats and recycle sockets that miss consecutive pong windows.
Source Context: Real-time bidirectional WebSocket gateway
Evidence: Idle clients behind aggressive NAT gateways stopped receiving broadcasts for minutes because neither endpoint detected the dead half-open socket.
