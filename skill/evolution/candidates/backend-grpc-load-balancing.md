# Candidate: L4 Load Balancing HTTP/2
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Use L7 (Application Layer) load balancing or client-side load balancing for gRPC traffic. L4 balancers will route all multiplexed HTTP/2 traffic from one client to a single pod.
Source Context: Internal gRPC traffic routing
Evidence: One backend pod was at 100% CPU while others were idle because a heavy client held a single persistent HTTP/2 connection through an L4 balancer.
