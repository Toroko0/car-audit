# Candidate: Idempotent Producer Missing
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Enable `enable.idempotence=true` on Kafka producers to prevent message duplication when network retries occur.
Source Context: Financial event publishing
Evidence: A brief network timeout caused the producer to retry sending an event, resulting in duplicate ledger entries because idempotency was disabled.
