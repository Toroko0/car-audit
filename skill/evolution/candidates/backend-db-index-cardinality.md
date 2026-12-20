# Candidate: Low Cardinality Index Scan
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Avoid creating B-tree indexes on low-cardinality boolean or enum columns; use partial indexes or composite indexes instead.
Source Context: Database table with an is_deleted flag
Evidence: The query planner ignored the is_deleted index because it lacked selectivity, resulting in a full table scan.
