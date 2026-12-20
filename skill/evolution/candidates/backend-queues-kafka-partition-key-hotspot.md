# Candidate: Kafka Partition Key High-Cardinality Skew Hotspot

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Using low-cardinality keys like static tenant types for Kafka partitioning routes high-volume traffic to a single partition, stalling consumer progress. Use composite keys combining tenant ID and entity ID.
Source Context: Kafka message producer partition key selection
Evidence: Single partition consumer lagged behind by 100,000 messages while idle partitions had 0 lag.
