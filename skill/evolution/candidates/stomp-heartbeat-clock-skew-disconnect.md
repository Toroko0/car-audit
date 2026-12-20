# Candidate: STOMP Protocol Heartbeat Clock Skew Disconnect

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Asymmetric STOMP heartbeat negotiation where client timing parameters omit network transit jitter allowance causes brokers to forcibly terminate active client sessions during minor timer drift. Add a minimum 20% heartbeat grace period tolerance on server-side pong timeout evaluations.
Source Context: Message broker STOMP WebSocket gateway
Evidence: Active client connections are closed by the STOMP broker every 60 seconds due to strict millisecond heartbeat deadline enforcement.
