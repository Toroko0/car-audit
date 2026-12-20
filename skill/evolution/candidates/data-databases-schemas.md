# Candidate: Query Predicate Index Coverage Validation
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Unindexed foreign key lookups cause table lock contention under high concurrency; require index coverage validation for all query predicates.
Source Context: relational database executing high-throughput transactional order queries
Evidence: Missing index on foreign key constraint caused table sequential scans and database deadlock storms
