# Candidate: PostgreSQL COUNT(*) scans full table due to MVCC

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Running `SELECT COUNT(*)` for pagination totals or dashboard counters on large PostgreSQL tables forces a full heap or index-only scan because MVCC visibility must be checked per tuple. Use `pg_class.reltuples` for estimates or keyset pagination.
Source Context: High-traffic web application displaying total page counts on large tables
Evidence: PostgreSQL MVCC documentation explains that row visibility is transaction-dependent, preventing O(1) cached table row counts.
