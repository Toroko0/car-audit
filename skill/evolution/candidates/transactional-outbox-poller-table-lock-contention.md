# Candidate: Transactional Outbox Poller Table Lock Contention

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: When polling transactional outbox tables across distributed worker instances, bare queries without row-level skip locking cause lock contention and duplicate message dispatch; execute SELECT ... FOR UPDATE SKIP LOCKED inside broker dispatch transactions.
Source Context: Relational database transactional outbox publisher worker
Evidence: Dual outbox publisher instances hit database CPU 100 percent due to lock contention on unindexed outbox table rows, causing dispatch latencies over 45 seconds.
