# Candidate: Db Schemas Serializable Isolation
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use serializable isolation or explicit row locking when concurrent transactions mutate shared counters.
Source Context: Relational database transaction handler
Evidence: Concurrent account withdrawals overwrote each other's balances under read committed.
