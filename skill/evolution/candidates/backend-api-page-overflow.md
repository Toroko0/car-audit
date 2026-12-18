# Candidate: Page Size Integer Overflow
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Enforce a hard upper bound on the `limit` or `per_page` query parameter to prevent database memory exhaustion.
Source Context: Public REST API collection endpoint
Evidence: An attacker passed limit=999999999, crashing the database with an Out of Memory error during record serialization.
