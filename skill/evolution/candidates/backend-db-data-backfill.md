# Candidate: Transaction Log Exhaustion
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Batch large data backfills (e.g., UPDATE 10 million rows) into chunks of 10,000 rows to prevent blowing up the transaction log/WAL.
Source Context: Schema migration backfill script
Evidence: A single UPDATE statement trying to modify 50 million rows exhausted the transaction log space and rolled back after 2 hours.
