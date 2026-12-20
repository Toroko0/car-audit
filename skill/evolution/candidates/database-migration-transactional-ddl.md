# Candidate: Database Migration Transactional DDL
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Execute database schema migrations within transactional DDL blocks (`BEGIN ... COMMIT`) to ensure atomic application and prevent partial schema states when errors occur.
Source Context: Automated schema migration tool runner
Evidence: A migration script failed midway through applying 4 table changes, leaving the database in an inconsistent half-migrated state that broke the application startup sequence.
