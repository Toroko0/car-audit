# Candidate: At-Least-Once Duplication
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Ensure Kafka consumer business logic is completely idempotent, as network partitions will cause duplicate message deliveries.
Source Context: Email notification worker
Evidence: Users received the same welcome email three times during a broker rolling restart.
