# Candidate: Synchronous WS Reconnection
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use randomized jitter when applying exponential backoff to WebSocket reconnect attempts to prevent overwhelming the server after a drop.
Source Context: Real-time collaborative editor
Evidence: When the server restarted, 10,000 clients reconnected at the exact same millisecond, instantly crashing the server again.
