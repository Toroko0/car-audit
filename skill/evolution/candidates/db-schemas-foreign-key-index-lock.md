# Candidate: Db Schemas Foreign Key Index Lock
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Create explicit indexes on foreign key columns in child tables to avoid full table scan locks.
Source Context: Relational schema constraint definition
Evidence: Deleting parent record triggered full table scan lock contention on child table.
