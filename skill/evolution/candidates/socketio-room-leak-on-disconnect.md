# Candidate: Socket Room Leak on Disconnect
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Explicitly remove disconnected sockets from application rooms and tracking maps on disconnect events to prevent memory leaks and redundant broadcast message delivery to dead sockets.
Source Context: Real-time WebSocket server managing room subscriptions
Evidence: Memory usage grew continuously over weeks because sockets were added to custom tracking rooms on join but never pruned when clients closed their browser tabs.
