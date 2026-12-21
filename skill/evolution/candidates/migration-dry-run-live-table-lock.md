# Candidate: Schema Migration Dry Run Taking Prod Locks
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: When running a schema validation or migration rehearsal on production with default lock timeouts, blocking DDL can queue behind long reads and stall writes; run rehearsals on a restored clone or enforce strict lock_timeout and statement_timeout guards.
Source Context: Relational database maintenance rehearsal causing an unexpected checkout slowdown during peak hours
Evidence: An aborted DDL check queued behind an analytics query and blocked concurrent inserts until lock_timeout was added.