# Candidate: GraphQL Query Depth Exhaustion
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Enforce maximum query depth and complexity scoring on GraphQL endpoints to prevent nested relation DOS.
Source Context: Public GraphQL endpoint
Evidence: A recursive query caused the DB CPU to spike to 100%.
