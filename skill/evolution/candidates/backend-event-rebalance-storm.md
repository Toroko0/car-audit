# Candidate: Consumer Group Rebalance Storm
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Tune session timeouts and heartbeat intervals in message brokers to prevent frequent consumer rebalancing under heavy CPU load.
Source Context: Event streaming consumer group
Evidence: A processing spike caused workers to miss heartbeats, triggering a continuous rebalance loop that halted processing.
