# Candidate: Missing Data Retention Schedules Keep Deleted User PII in Backups Forever
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Pair live database deletion workflows with documented backup expiration TTLs and post-restore deletion replay logs. Promising immediate total erasure without aligning backup retention violates privacy disclosures and resurrects deleted records after restores.
Source Context: Web application deleting account rows in production while retaining immutable snapshots indefinitely
Evidence: A quarterly restore exercise unexpectedly reinstated previously deleted test user records; implementing bounded backup TTLs plus a deletion-replay table aligned actual behavior with policy.
