# Candidate: System Cutover Retry Creating Duplicate Migrated Records

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Restarting a partially failed migration import script without deterministic idempotency keys inserts duplicate records that corrupt reconciliation totals and complicate rollback. Key every batch write on the legacy record identifier and verify upsert behavior during dry runs.
Source Context: Production cutover import interrupted mid-run by a transient network timeout before being re-executed against the target database.
Evidence: Operational reliability guidance recommends idempotent recovery paths for all state-mutating cutover and backfill steps.
