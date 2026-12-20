# Candidate: gRPC Circuit Breaker Half Open Thundering Herd

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Transitioning client-side circuit breakers from OPEN to HALF-OPEN with unrestricted request volume re-crashes recovering downstream services; enforce single-request probing with progressive trial traffic caps before fully restoring circuit state.
Source Context: gRPC microservice inter-service communication client
Evidence: Recovering user authentication service crashed immediately upon entering HALF-OPEN state as 800 queued RPC calls flooded the single instance within 10 milliseconds.
