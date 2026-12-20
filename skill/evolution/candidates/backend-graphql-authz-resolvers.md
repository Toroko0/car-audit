# Candidate: Bypassed Resolver Authorization
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Enforce authorization checks at the individual field resolver level, not just at the top-level query or mutation entry point.
Source Context: Nested GraphQL graph
Evidence: An attacker accessed restricted financial data by pivoting through a public user profile query that nested into the billing fields.
