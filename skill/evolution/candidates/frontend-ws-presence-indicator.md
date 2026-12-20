# Candidate: Stale Presence Indicators
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Implement a heartbeat/ping mechanism and automatically transition remote users to "offline" if a heartbeat is missed for 30 seconds.
Source Context: User online status list
Evidence: A user appeared "Online" for hours after their laptop died because the browser never sent a graceful WebSocket close frame.
