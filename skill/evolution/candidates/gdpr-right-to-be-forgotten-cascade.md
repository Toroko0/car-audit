# Candidate: GDPR Right to be Forgotten Cascade
Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: Executing a GDPR 'Right to be Forgotten' deletion request on primary databases without cascading the deletion to analytical data lakes and raw S3 logs results in compliance failure. Fix: Implement a unified deletion orchestration service that cascades user ID purges across transactional DBs, data warehouses, and immutable log archives.
Source Context: processing a privacy deletion request for a user in the European Union.
Evidence: Regulators find the user's PII still sitting in a cold-storage Hadoop cluster 60 days after the deletion confirmation.
