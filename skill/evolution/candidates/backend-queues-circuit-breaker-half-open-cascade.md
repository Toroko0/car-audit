# Candidate: Circuit Breaker Half-Open State Rapid Probe Cascade

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Allowing unrestricted trial traffic when a circuit breaker enters the half-open state overloads recovering microservices and triggers immediate trips back to open. Limit half-open trial requests to 1% of traffic.
Source Context: Inter-service client circuit breaker manager
Evidence: Service recovering from outage tripped circuit breaker back open within 1 second of entering half-open state.
