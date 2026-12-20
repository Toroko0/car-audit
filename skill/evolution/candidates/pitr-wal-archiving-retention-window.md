# Candidate: PITR WAL Archiving Retention Window
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Configure automated Point-In-Time Recovery (PITR) WAL archiving retention windows of at least 7 to 30 days to protect production databases against silent data corruption bugs.
Source Context: Relational database backup and WAL archiving configuration
Evidence: A silent data corruption bug went unnoticed for 5 days, but because WAL archiving retention was set to only 3 days, database point-in-time recovery to the uncorrupted state was impossible.
