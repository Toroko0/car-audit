# Candidate: Partial Restore Sequence Failure
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Restoring a relational database from a snapshot without strictly ordering the restoration of reference tables before foreign-key constrained tables causes massive constraint violations. Fix: Disable all foreign key checks during the bulk insert phase, or orchestrate the restore in a topologically sorted DAG.
Source Context: executing a disaster recovery script to rebuild the staging database.
Evidence: The restore script crashes midway through inserting 'Orders' because the corresponding 'Customers' table hasn't been populated yet.
