# Candidate: WebSocket Active Connection Mid-Session Auth Revocation Failure

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Validating authentication tokens only during the initial WebSocket HTTP upgrade handshake leaves active sockets open after user permissions are revoked. Periodically re-evaluate active socket authentication states.
Source Context: Real-time WebSocket session authorization validator
Evidence: Demoted user retained access to sensitive real-time chat room because active WebSocket connection remained open for hours.
