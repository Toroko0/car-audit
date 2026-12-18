# Candidate: POST Retry Duplication
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Require an Idempotency-Key header on critical POST endpoints to safely allow clients to retry requests on network timeouts.
Source Context: Money transfer API
Evidence: A user refreshed the page during a slow transfer, triggering a duplicate POST request that drained their balance.
