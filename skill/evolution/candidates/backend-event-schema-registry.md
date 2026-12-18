# Candidate: Missing Schema Registry
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Use a centralized schema registry (e.g., Avro, Protobuf) for event streams to prevent producers from silently breaking consumer parsing logic.
Source Context: Kafka event publishing
Evidence: A producer changed a timestamp field from integer to ISO string, crashing 15 downstream consumer services simultaneously.
