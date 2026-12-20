# Candidate: B-Tree Index Bloat
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Periodically rebuild heavily updated B-Tree indexes (e.g., REINDEX CONCURRENTLY) to reclaim space and maintain lookup performance.
Source Context: High-churn queue table in PostgreSQL
Evidence: Query performance degraded by 400% over 6 months because the primary index grew to 50GB mostly containing dead tuples.
