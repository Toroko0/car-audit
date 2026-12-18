# Candidate: Unprocessed Tombstones
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Consumer applications must explicitly handle null payloads (tombstones) in compacted topics to correctly process deletions.
Source Context: Materialized view consumer
Evidence: The consumer crashed with a NullPointerException when trying to parse a tombstone message.
