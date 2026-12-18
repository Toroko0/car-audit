# Candidate: WebSocket Slow Consumer Outbound Buffer Heap Memory OOM

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Buffering outbound WebSocket messages indefinitely for slow network clients consumes server RAM until worker nodes crash. Enforce maximum per-socket outbound buffer size caps and disconnect slow sockets.
Source Context: WebSocket connection manager and frame broadcast engine
Evidence: Stalled mobile client caused 50MB outbound buffer accumulation, triggering node process OOM.
