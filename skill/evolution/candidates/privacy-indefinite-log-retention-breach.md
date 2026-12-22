# Candidate: Indefinite Log Retention Conflicts With Data Minimization Mandates
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Archiving raw application and access logs containing personal identifiers indefinitely violates storage-limitation principles and expands breach exposure. Assign automated TTL expiration policies per log class and scrub or pseudonymize identifiers at ingestion time.
Source Context: privacy compliance and data governance
Evidence: During an audit, years of raw debug logs retained user email addresses and IP addresses long after account deletion requests were marked complete.
