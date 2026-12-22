# Candidate: Data Deletion Workflows Skipping Backup Expiration Violate Right to Erasure
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Deleting a user row from the primary database without documenting automated backup retention windows or tombstone replay scripts lets erased personal data resurrect silently during disaster recovery. Maintain an explicit backup-expiry SLA and replay deletion logs automatically after any point-in-time restore.
Source Context: GDPR and privacy compliance engineering
Evidence: Restoring an older database snapshot re-introduced previously deleted user emails until replayable deletion tombstones were added.
