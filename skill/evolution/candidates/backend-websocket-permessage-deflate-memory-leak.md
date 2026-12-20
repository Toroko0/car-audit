# Candidate: WebSocket Compression Memory Exhaustion
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Enabling permessage-deflate without disabling context takeover retains sliding window LZ77 buffers per socket causing server OOM -> Set server_no_context_takeover or tune window bits.
Source Context: High concurrency WebSocket gateway handling persistent real-time client connections
Evidence: Gateway process allocates dedicated zlib window state per socket, driving RAM usage linearly with active connection count
