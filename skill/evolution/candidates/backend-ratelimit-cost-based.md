# Candidate: Missing Cost-Based Limiting
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Rate limit complex endpoints based on computational cost (e.g., query depth or CPU time) rather than flat request counts.
Source Context: Public GraphQL API
Evidence: An attacker stayed under the 100 requests/minute limit but sent highly nested queries that maxed out the database CPU.
