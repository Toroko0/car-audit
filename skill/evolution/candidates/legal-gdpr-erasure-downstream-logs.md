# Candidate: Incomplete GDPR Erasure Across Logs and Search Indexes
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Deleting a user row from the primary database on a GDPR erasure request while leaving PII in analytics logs or search indexes violates right-to-erasure obligations. Propagate deletion or cryptographic erasure to downstream stores and document backup TTLs.
Source Context: Privacy compliance and data deletion pipelines
Evidence: Deleted user emails remain searchable in log aggregators and secondary indexes months after account deletion
