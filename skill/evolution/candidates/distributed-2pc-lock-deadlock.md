# Candidate: Distributed 2PC Lock Deadlock
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Executing Two-Phase Commit (2PC) transactions across multiple database shards without enforcing global lock acquisition ordering leads to multi-shard deadlock cycles. Fix: Enforce strict deterministic global lock ordering (e.g., sorting shard locks by shard ID) across all 2PC transaction orchestrators.
Source Context: orchestrating cross-shard money transfers in a distributed relational database.
Evidence: Shard A and Shard B dead-lock each other during concurrent cross-shard transfers, causing 50% of financial transactions to fail with 2PC abort errors.
