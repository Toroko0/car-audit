# Candidate: Data Deletion Request Misses Immutable Backups
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Deleting user records only from primary databases overlooks encrypted backup snapshots that could resurrect erased data during a restore. Maintain a deletion tombstone log replayed after any backup recovery.
Source Context: GDPR erasure request fulfillment workflow
Evidence: Staging restore from a 30-day snapshot reintroduces previously deleted customer accounts.
