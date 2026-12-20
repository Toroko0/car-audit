# Candidate: Distributed Rate Limiter Read-Before-Write Race Condition

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Implementing fixed-window or token-bucket rate limiters with separate GET and SET Redis commands creates a race window under high concurrency that allows clients to exceed burst quotas by orders of magnitude.
Source Context: Distributed API gateway enforcing per-client rate limit quotas
Evidence: Load test executes 1,200 requests within 100-request sliding window due to non-atomic Redis key updates
