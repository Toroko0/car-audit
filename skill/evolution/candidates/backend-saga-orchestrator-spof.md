# Candidate: Saga Orchestrator SPOF
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Ensure Saga orchestrators persist their state machine execution steps durably to a database, allowing recovery if the orchestrator pod crashes mid-workflow.
Source Context: Complex order fulfillment saga
Evidence: The orchestrator pod was restarted during a deployment, leaving 500 orders permanently stuck in a "Payment Pending" limbo.
