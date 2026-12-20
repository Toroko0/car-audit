# Candidate: Privacy Policies Claiming Retention Without Automated Deletion Jobs
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Publishing finite customer data retention periods in privacy notices without running automated expiration jobs leaves expired logs and inactive records accumulating indefinitely, creating regulatory misrepresentation risk. Pair every stated retention window with an audited TTL deletion workflow and dry-run verification report.
Source Context: data privacy retention enforcement
Evidence: Routine storage audits reveal multi-year historical logs surviving past stated retention limits due to missing purge schedules.
