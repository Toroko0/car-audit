# Candidate: Blocking Index Creation
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Always use CONCURRENTLY (or engine equivalent) when creating indexes on live production tables to prevent blocking writes.
Source Context: Database schema migration
Evidence: A standard CREATE INDEX command halted all INSERT and UPDATE queries on the users table for 5 minutes.
