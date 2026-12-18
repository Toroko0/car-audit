# Candidate: Missing Connection Backoff
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Configure keepalive pings and connection backoff settings on gRPC channels to handle L4 load balancer silent connection drops.
Source Context: Persistent microservice connections
Evidence: Services permanently lost connectivity to a peer after a network hiccup because the dropped TCP connection was never detected.
