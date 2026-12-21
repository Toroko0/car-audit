# Candidate: Schema Migration Missing Lock Timeout
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Executing ALTER TABLE migrations without setting a lock timeout stalls incoming reads and writes behind any long-running transaction. Set a short lock_timeout and retry safely on timeout.
Source Context: Zero-downtime relational migration pipeline
Evidence: One idle reporting query causes connection pool exhaustion during a column migration.
