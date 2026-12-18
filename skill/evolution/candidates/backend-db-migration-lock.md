# Candidate: Exclusive Lock on ADD COLUMN
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Provide explicit DEFAULT values combined with NOT NULL in a multi-step migration, or use engine-specific fast-default features to avoid locking entire tables.
Source Context: Adding a column to a 100M row table
Evidence: Adding a column with a function-based default value acquired an exclusive lock, causing a 10-minute production outage.
