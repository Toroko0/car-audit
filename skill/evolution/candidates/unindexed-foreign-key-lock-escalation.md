# Candidate: Unindexed Foreign Key Lock Escalation
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Omitting a database index on a child table's foreign key column forces the relational engine to perform full table scans during parent row deletions, triggering widespread row and table locks. Fix: Create explicit B-tree indexes on all foreign key columns across child tables in migration scripts.
Source Context: executing a batch cleanup of inactive user accounts from the database.
Evidence: Deleting a single parent user row locks the entire 10-million-row comments table for 15 seconds, causing timeouts across all active application threads.
