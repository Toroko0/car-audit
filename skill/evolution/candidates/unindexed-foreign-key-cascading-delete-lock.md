# Candidate: Unindexed Foreign Key Cascading Delete Lock
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Always create database indexes on foreign key columns in child tables to avoid full table scans and severe table-level lock contention during cascading parent deletes.
Source Context: Relational database schema constraint definition
Evidence: Deleting a parent organization record locked the entire child table for 30 seconds because the foreign key column lacked an index, triggering a full table scan lock.
