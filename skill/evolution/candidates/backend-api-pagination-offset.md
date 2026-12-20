# Candidate: Offset Pagination DB Degradation
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Use cursor-based pagination (keyset) instead of offset-based pagination for large tables to prevent latency.
Source Context: List endpoint for historical records
Evidence: Queries with offset=1000000 timed out after 30 seconds.
