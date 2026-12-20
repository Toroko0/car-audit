# Candidate: Missing Foreign Key Index
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Always create indexes on foreign key columns to prevent full table scans when cascading deletes or filtering by relations.
Source Context: Relational order and item tables
Evidence: Deleting a single user took 30 seconds because the database had to scan a billion row log table.
