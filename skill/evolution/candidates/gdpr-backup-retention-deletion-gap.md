# Candidate: Erasure Requests Ignored in Immutable Backup Archives
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Deleting personal records only from primary databases while retaining unencrypted or unindexed copies in long-term backups risks resurrecting erased users during disaster recovery. Maintain a deletion tombstone log replayed after every restore and document finite backup expiration windows.
Source Context: privacy erasure workflow engineering
Evidence: Restoring a snapshot older than a completed erasure request reintroduces deleted user records unless a post-restore suppression list is automatically applied.
