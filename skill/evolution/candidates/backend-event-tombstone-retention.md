# Candidate: Log Compaction Tombstone Loss
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Configure log compaction retention limits so that slow consumers have enough time to read tombstone (delete) messages before they are purged.
Source Context: Kafka compacted topic for state
Evidence: A consumer that was offline for a day missed the deletion events, resulting in deleted users remaining active in the projection.
