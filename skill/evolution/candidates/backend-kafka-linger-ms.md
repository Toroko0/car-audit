# Candidate: Zero Linger Batching
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Set `linger.ms` to a small value (e.g., 5-10ms) to allow Kafka producers to batch messages, significantly increasing throughput and reducing broker CPU load.
Source Context: High-volume telemetry ingestion
Evidence: The Kafka cluster became CPU-bound because the producer sent 100,000 individual 100-byte messages per second instead of batching them.
