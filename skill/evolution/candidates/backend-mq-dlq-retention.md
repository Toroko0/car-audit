# Candidate: DLQ Message Expiration
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Set Dead Letter Queue (DLQ) retention periods significantly longer (e.g., 14 days) than primary queues to allow time for manual triage and redrive.
Source Context: Event driven architecture
Evidence: By the time engineers investigated a bug on Monday morning, the failed messages in the DLQ had already expired and were permanently lost.
