# Candidate: Idempotent Worker Retries
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Extract idempotency keys from message headers and deduplicate at the database level before side-effects.
Source Context: Payment processing worker
Evidence: Network timeout caused a double-charge when a worker retried a successful but unacknowledged payment.
