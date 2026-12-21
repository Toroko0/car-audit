# Candidate: Privacy Retention Policy Never Executing Automated Purge
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Drafting formal retention schedules without automating database TTL cleanup turns stated privacy policies into unenforceable promises that expand breach risk. Wire scheduled deletion jobs with audit logs.
Source Context: GDPR data retention operational compliance
Evidence: Security audit finds inactive account tables holding records years past published expiry limits.
