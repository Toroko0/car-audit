# Candidate: Optimistic UI Conflict
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Tag optimistic mutations with client-side UUIDs and reconcile them against incoming WebSocket broadcasts to prevent jarring UI snap-backs.
Source Context: Chat message submission
Evidence: The user saw their sent message appear, disappear for 200ms, and reappear because the websocket broadcast overwrote the optimistic state.
