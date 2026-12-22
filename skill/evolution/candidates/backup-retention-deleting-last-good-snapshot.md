# Candidate: Backup Retention Deleting Last Good Snapshot
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Running fixed rolling backup retention blindly purges the last uncorrupted snapshot if silent data corruption goes unnoticed past the retention window; keep immutable periodic monthly archives alongside short daily snapshots.
Source Context: Automated database backup retention schedule
Evidence: A silent application bug corrupted records for ten days, rolling past a seven-day daily backup window before detection.
