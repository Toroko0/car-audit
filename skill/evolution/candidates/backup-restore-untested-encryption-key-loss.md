# Candidate: Untested Backups Fail Restore Due to Missing Decryption Keys
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Archiving encrypted database backups without storing or verifying the matching decryption key material alongside disaster-recovery runbooks makes snapshots unrecoverable during an outage. Schedule automated periodic restore drills into isolated environments using only documented recovery credentials.
Source Context: database backup and disaster recovery operations
Evidence: During a recovery exercise, intact snapshot files failed to decrypt because the retired KMS key had been scheduled for deletion without re-encrypting older archives.
