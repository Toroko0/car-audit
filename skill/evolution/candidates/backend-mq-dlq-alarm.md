# Candidate: Silent DLQ Drops
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Configure high-priority alerting on the Dead Letter Queue depth metric (DLQ > 0) to detect unhandled poison pills immediately.
Source Context: Payment processing system
Evidence: Hundreds of payments failed silently over a week because nobody was monitoring the Dead Letter Queue.
