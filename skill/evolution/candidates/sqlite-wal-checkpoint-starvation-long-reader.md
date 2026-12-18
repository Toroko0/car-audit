# Candidate: SQLite WAL file grows unboundedly under long read transactions

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Holding a long-lived read transaction in SQLite WAL mode prevents checkpointing past that reader's snapshot, causing the `-wal` file to grow without bound under continuous writes. Keep read transactions short-lived and run periodic `PRAGMA wal_checkpoint(TRUNCATE)`.
Source Context: Embedded database service using SQLite in WAL mode with concurrent readers and writers
Evidence: SQLite WAL documentation notes that a single unclosed read transaction pins the oldest WAL mark, blocking space reuse.
