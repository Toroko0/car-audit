# Candidate: Silent Consumer Lag
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Alert on Kafka consumer lag (offset difference) rather than just CPU/Memory, to detect when workers are silently failing to keep up.
Source Context: Data ingestion pipeline
Evidence: The workers looked healthy, but data was 12 hours delayed because processing was slower than ingestion.
