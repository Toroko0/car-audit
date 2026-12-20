# Candidate: gRPC Client-Side Load Balancing Subchannel Connection Churn

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Using round_robin gRPC client load balancing without DNS resolution caching creates rapid subchannel reconnect churn when backend pods scale up or down. Configure DNS resolver backoff and subchannel connection pooling limits.
Source Context: Inter-service gRPC client load balancer configuration
Evidence: Rapid pod scaling caused gRPC client channels to open 5,000 short-lived TCP connections, spiking CPU overhead.
