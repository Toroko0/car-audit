# Candidate: WebSocket Reconnect Missing Randomized Jitter
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Having thousands of disconnected WebSocket clients retry at identical fixed intervals creates synchronized spikes that knock recovering servers straight back down. Apply exponential backoff with random jitter.
Source Context: Real-time client reconnection strategy
Evidence: Brief load-balancer restart escalates into prolonged flapping from synchronized reconnect waves.
