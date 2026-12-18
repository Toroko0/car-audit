# Candidate: Blocking Enum Alteration
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use lookup tables with foreign keys instead of native ENUM types if the allowed values change frequently to avoid table locks.
Source Context: Status tracking column
Evidence: Adding a new status to an ENUM column locked the orders table for 15 minutes during a migration.
