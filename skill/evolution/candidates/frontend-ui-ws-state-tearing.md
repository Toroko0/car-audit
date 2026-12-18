# Candidate: WebSocket State Tearing
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Buffer incoming WebSocket events if the initial HTTP data fetch is still pending to prevent out-of-order state application.
Source Context: Live sports score dashboard
Evidence: A websocket update for "Score: 2" arrived before the HTTP fetch for "Score: 1" resolved, causing the UI to overwrite the new score with the old one.
