# Candidate: Cascading Timeout Storm
Target: playbooks/technology/software/backend/microservices-and-distributed-systems.md
Rule: Calling downstream microservices without implementing circuit breakers or aggressive request timeouts causes thread pool exhaustion that cascades across the entire cluster. Fix: Enforce strict request timeouts (e.g., 500ms) and wrap remote calls with a circuit breaker pattern (e.g., Resilience4j) that fast-fails on downstream degradation.
Source Context: handling user checkout requests in an e-commerce microservices architecture.
Evidence: A 2-second database slowdown in the inventory service cascades to block connection pools in the payment and notification services, crashing the entire platform.
