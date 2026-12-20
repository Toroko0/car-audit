# Candidate: Data Retention Policy Ignoring Immutable Backup Erasure
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: When a GDPR deletion workflow deletes rows from the primary database without a documented backup-expiration or tombstoning policy, restored backups resurrect erased user data; enforce bounded backup TTLs and post-restore deletion replay.
Source Context: Privacy compliance audit
Evidence: Database restore drills re-introduced previously deleted user records into production.
