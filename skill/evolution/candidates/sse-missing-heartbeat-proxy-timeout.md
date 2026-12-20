# Candidate: SSE Missing Heartbeat Proxy Timeout
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Send periodic comment heartbeats (`: ping\n\n`) every 15 to 30 seconds over Server-Sent Events (SSE) connections to prevent reverse proxies and load balancers from dropping idle HTTP streams.
Source Context: Real-time notification microservice streaming SSE to clients
Evidence: Client event streams dropped unexpectedly every 60 seconds because intermediate Nginx load balancers closed idle HTTP connections lacking data traffic.
