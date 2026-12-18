# Candidate: Distributed Saga Compensating Action Idempotency Failure

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Executing non-idempotent compensating steps during distributed saga rollbacks causes duplicate refunds or state corruption when network retries occur. Ensure all compensating saga handlers are strictly idempotent.
Source Context: Distributed saga orchestrator failure compensation handler
Evidence: Network retry of compensating step issued duplicate refund credit to user account.
