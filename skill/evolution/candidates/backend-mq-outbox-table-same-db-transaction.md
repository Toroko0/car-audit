# Candidate: Dual Write Event Loss on DB Rollback
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Publishing domain events to message brokers outside database transactions causes event loss on commit failure -> Save outbound events to outbox table inside same database transaction as domain entities.
Source Context: Microservice updating entity state and publishing domain events to message broker
Evidence: Event published to message queue succeeds but database transaction rolls back producing phantom state events
