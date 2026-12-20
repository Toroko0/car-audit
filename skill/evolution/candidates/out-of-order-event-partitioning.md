# Candidate: Out Of Order Event Partitioning
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Publishing entity state updates across multiple Kafka partitions without using a consistent partition key (like ccount_id) destroys chronological event ordering. Fix: Set the partition key explicitly to the unique entity identifier to guarantee all state updates for that entity route to the same partition.
Source Context: streaming account balance updates to downstream analytics services.
Evidence: A 'Account Created' event arrives at the consumer after an 'Account Closed' event because the events were routed to different partitions, corrupting analytics state.
