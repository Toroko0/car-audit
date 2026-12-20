# Candidate: Poison Pill Message Block
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Consuming stream events without a Dead Letter Queue (DLQ) causes un-parseable 'poison pill' messages to repeatedly crash consumers, blocking partition offset progression indefinitely. Fix: Catch deserialization and schema validation errors, log the raw payload, and route unprocessable messages directly to a Dead Letter Queue topic.
Source Context: processing real-time order events from an Apache Kafka topic.
Evidence: A single malformed JSON payload halts processing for all 50,000 subsequent messages on Partition 2 because the consumer service continuously crashes and retries.
