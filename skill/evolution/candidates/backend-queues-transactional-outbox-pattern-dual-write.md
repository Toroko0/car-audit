# Candidate: Microservice Dual-Write DB Event Publish Partial Failure

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Publishing messages directly to brokers after database commits without a transactional outbox creates state drift when worker processes crash mid-publish. Persist events in a transactional outbox table within the same DB transaction.
Source Context: Microservice event producer database transaction handler
Evidence: Process OOM crash after DB commit lost the outbound order event permanently.
