# Candidate: Socket.IO Room Join Race Condition Broadcast Drop

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Emitting room broadcasts immediately after asynchronous socket join calls without awaiting adapter completion causes cluster nodes to drop messages for newly joined sockets. Await join promise resolution across Redis adapters before triggering room-scoped event broadcasts.
Source Context: Multi-node socket room notification cluster
Evidence: Broadcast events sent during room authorization fail to deliver to newly connected clients across distributed cluster nodes.
