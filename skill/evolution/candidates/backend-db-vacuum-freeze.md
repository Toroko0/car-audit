# Candidate: Transaction ID Wraparound
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Tune autovacuum settings on high-write relational tables to prevent forced downtime from transaction ID wraparound limits.
Source Context: High frequency telemetry table
Evidence: The database went into read-only mode to prevent data corruption when the transaction counter maxed out.
