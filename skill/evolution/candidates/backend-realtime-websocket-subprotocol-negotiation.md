# Candidate: WebSocket Subprotocol Header Handshake Mismatch

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Failing to return the matched Sec-WebSocket-Protocol header in HTTP upgrade responses causes browser WebSocket clients to terminate connections. Validate and reflect requested subprotocols during HTTP handshake.
Source Context: WebSocket server handshake and subprotocol negotiator
Evidence: Client requested graphql-transport-ws subprotocol but server omitted Sec-WebSocket-Protocol header, causing client connection drop.
