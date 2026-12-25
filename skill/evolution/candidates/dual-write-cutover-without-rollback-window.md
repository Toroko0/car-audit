# Candidate: Dropping legacy write sync before verifying rollback window traps corrupt state

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: When a schema migration disables reverse synchronization immediately after switching reads to the new table, discovering a subtle write bug leaves no clean rollback path without losing recent updates. Keep bidirectional or reversible sync active for a defined bake window and verify automated row-count and checksum parity before retiring the legacy writer.
Source Context: Production relational database table cutover under continuous write traffic
Evidence: Reliability engineering guidance recommends maintaining reversible migration windows and continuous parity verification until post-cutover error budgets remain stable.
