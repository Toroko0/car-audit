# Candidate: Realtime WebSocket Clients Reconnect Simultaneously Without Backoff
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Apply exponential backoff with full random jitter on every WebSocket client reconnect handler rather than retrying on a fixed short interval. Server restarts trigger synchronized connection storms that overload freshly booted edge nodes.
Source Context: Real-time web app reconnecting dropped sockets every two seconds across thousands of open tabs
Evidence: A brief gateway deploy escalated into a sustained reconnect storm; adding jittered exponential backoff flattened recovery load immediately.
