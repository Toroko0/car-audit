# Candidate: Stale WebSocket Auth Token
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Close and re-establish WebSocket connections or send a re-auth frame when the primary HTTP session token is refreshed.
Source Context: Secure messaging application
Evidence: The websocket connection remained open and authenticated for 3 days even after the user changed their password and revoked all sessions.
