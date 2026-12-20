# Candidate: PgBouncer Transaction Mode
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use transaction pooling mode in PgBouncer for high-concurrency stateless web apps, but never use session-level features (like prepared statements or SET commands) which will leak across requests.
Source Context: PostgreSQL connection pooling
Evidence: A query failed sporadically because it relied on a prepared statement that was instantiated on a different backend connection in transaction mode.
