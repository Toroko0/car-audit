# Candidate: Saga Orchestrator Compensating Action Failure Deadlock

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: When executing distributed saga orchestrations, unhandled failures in compensating transactions leave upstream services in partially committed state; enforce idempotent retry budgets, fallback human-in-the-loop quarantine queues, and explicit saga state persistence.
Source Context: Microservices saga orchestration coordinator engine
Evidence: Payment saga compensating refund call failed due to third-party gateway 500 error, leaving order service in CANCEL_PENDING indefinitely while inventory reservation remained unlocked.
