# Candidate: Realtime Presence Delta Queue Overflow During Cluster Rebalance

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Broadcasting individual presence join and leave events during node failover or cluster rebalancing overwhelms client event queues and triggers CPU spikes. Batch and coalesce presence state transitions into periodic snapshot deltas during high-churn cluster events.
Source Context: Distributed presence service state synchronization engine
Evidence: Client applications freeze and crash due to thousands of unbatched presence delta events arriving during cluster node failover.
