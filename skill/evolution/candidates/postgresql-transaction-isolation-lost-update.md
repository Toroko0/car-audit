# Candidate: PostgreSQL Transaction Isolation Lost Update
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use `SERIALIZABLE` isolation or explicit row locking (`SELECT ... FOR UPDATE`) when concurrent transactions mutate shared counters or balances under Read Committed isolation.
Source Context: Relational database transaction handling financial balances
Evidence: Concurrent account withdrawals overwrote each other's balances because the default Read Committed isolation level allowed a lost update race condition.
