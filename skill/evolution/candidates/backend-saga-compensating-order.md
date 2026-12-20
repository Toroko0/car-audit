# Candidate: Out of Order Compensation
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Design compensating transactions to handle the scenario where the rollback event arrives before the original creation event (Commutative updates).
Source Context: Inventory allocation compensation
Evidence: The cancellation event arrived first and was ignored as "not found". The delayed creation event then arrived and permanently allocated the stock.
