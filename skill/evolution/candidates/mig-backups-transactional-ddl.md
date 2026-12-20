# Candidate: Mig Backups Transactional Ddl
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Execute database schema migrations within transactional DDL blocks to ensure atomic application.
Source Context: Schema migration runner tool execution
Evidence: Failed migration left database in inconsistent half-applied state.
