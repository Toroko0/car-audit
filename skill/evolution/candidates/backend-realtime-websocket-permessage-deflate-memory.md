# Candidate: WebSocket permessage-deflate Compression Memory Spike

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Enabling permessage-deflate WebSocket compression with default sliding window settings allocates up to 300KB per active connection, crashing high-concurrency servers. Tune clientNoContextTakeover and serverNoContextTakeover options.
Source Context: High-concurrency WebSocket gateway server compression config
Evidence: 10,000 active WebSocket connections consumed 3GB memory due to permessage-deflate window context retention.
