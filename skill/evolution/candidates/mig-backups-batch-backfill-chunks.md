# Candidate: Mig Backups Batch Backfill Chunks
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Process historical table backfills in small batched increments to prevent table lock contention.
Source Context: Historical data backfill and migration script
Evidence: Monolithic transaction locked table for 45 minutes causing timeout outage.
