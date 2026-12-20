# Candidate: API Gateway Timeout Cascading
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Avoid unbounded retries on 504 Gateway Timeout which triggers connection pool exhaustion. Apply jittered exponential backoff and circuit breakers.
Source Context: API gateway handling microservice traffic
Evidence: During traffic surge, downstream service outage caused upstream thread exhaustion due to missing circuit breaker.
