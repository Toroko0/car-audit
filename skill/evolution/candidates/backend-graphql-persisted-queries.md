# Candidate: Missing Persisted Queries
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Use Automated Persisted Queries (APQ) to reduce network payload size and allow CDN caching of complex GraphQL queries via standard HTTP GET requests.
Source Context: Public mobile GraphQL API
Evidence: Mobile clients suffered high latency over 3G networks because every request sent a 5KB raw query string payload instead of a short hash.
