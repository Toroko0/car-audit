# Candidate: Saga Compensating Action Failure
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Ensure compensating transactions in Saga patterns are strictly idempotent and retried indefinitely via a reliable queue until they succeed.
Source Context: E-commerce order fulfillment Saga
Evidence: A payment was refunded, but the compensating action to restock inventory failed and was dropped, leading to phantom stock.
