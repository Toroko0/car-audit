# Candidate: Unbounded In-Memory WebSocket Queues OOM Slow Consumers
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Pushing real-time broadcasts into unbounded per-connection send buffers lets one stalled mobile client exhaust server heap memory across all connected peers. Cap outbound queue depth per socket, coalesce stale state updates, and disconnect slow consumers that exceed high-water marks.
Source Context: real-time WebSocket backend gateway
Evidence: A handful of throttled clients caused unbounded outbound buffer growth until the broker hit container memory limits and restarted.
