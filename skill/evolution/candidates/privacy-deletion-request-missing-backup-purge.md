# Candidate: Privacy Deletion Request Missing Backup Purge
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Deleting a user row only from the primary database while leaving copies in search indexes, analytics lakes, or long-lived backups leaves erasure requests incomplete; maintain a deletion manifest covering all secondary stores and document backup TTL expiry.
Source Context: GDPR data-subject erasure request workflow
Evidence: A supposedly purged account reappeared in internal support search results weeks later because the search index lacked a delete hook.
