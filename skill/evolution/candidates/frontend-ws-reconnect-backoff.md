# Candidate: Aggressive Reconnect Drain
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Implement exponential backoff (e.g., 1s, 2s, 4s, 8s) for WebSocket reconnections to prevent draining mobile battery during extended outages.
Source Context: Real-time dashboard
Evidence: The app attempted to reconnect to a downed server 10 times a second, destroying the user’s mobile battery in minutes.
