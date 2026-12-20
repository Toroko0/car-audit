# Candidate: Consumer Group Rebalance Storm
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Executing long-running synchronous processing tasks inside a message listener loop that exceeds max.poll.interval.ms causes Kafka to mark the consumer dead, triggering endless consumer group rebalance storms. Fix: Offload heavy processing to an asynchronous worker thread pool or increase max.poll.interval.ms to exceed max batch execution time.
Source Context: processing video transcoding tasks triggered via Kafka consumer messages.
Evidence: Consumer group lag explodes because the cluster spends 90% of its time performing endless partition rebalances instead of processing messages.
