# Candidate: Cross-Site WebSocket Hijacking Missing Origin Verification

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Accepting HTTP WebSocket upgrade requests without strictly checking the Origin header allows third-party browser contexts to establish authenticated WebSocket connections using ambient cookies. Validate the Origin header against an explicit allowed domain list during the HTTP upgrade handshake.
Source Context: Realtime WebSocket authentication handshake module
Evidence: Malicious external websites execute unauthorized WebSocket actions using session cookies sent automatically by victim browsers during upgrade.
