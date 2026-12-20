# Candidate: Data Retention Policies Retaining PII Inside Debug Logs
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Scrubbing personal records from primary database tables while leaving full request bodies, emails, or tokens inside observability logs defeats erasure requests and widens breach blast radius. Redact sensitive fields at the logger boundary and apply short rolling log retention windows.
Source Context: application logging privacy compliance
Evidence: Completed database erasures leave customer emails searchable inside centralized log aggregators for months.
