# Candidate: Large Table Backfill Batching Locks
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: When backfilling columns on large production tables, process updates in small batched increments with transaction pauses to prevent prolonged table lock contention and transaction log bloat.
Source Context: Historical data backfill and migration script
Evidence: A data backfill script updated 50 million rows in a single monolithic transaction, locking the table for 45 minutes and causing an application timeout outage.
