# Candidate: gRPC Keepalive Ping Without Active Stream Connection Drop

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Sending HTTP/2 keepalive PING frames on idle gRPC connections without active streams causes servers to reject calls with ENHANCE_YOUR_CALM rate limits. Set permit_without_stream to false on client channels.
Source Context: gRPC client transport layer keepalive configuration
Evidence: Client keepalive PING sent every 10s on idle channel triggered gRPC server GOAWAY rate limit shutdown.
