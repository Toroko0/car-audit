# Candidate: GraphQL Query Depth Limit Bypass via Circular Fragment Spreads

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Query depth calculators ignoring inline fragment and fragment spread expansion allow clients to hide deeply nested queries from depth-limiting validation. Expand all fragments during AST traversal before applying depth validation limits.
Source Context: GraphQL API query validation engine depth middleware
Evidence: Nested fragment spreads bypassed query depth check of 5 and executed a 15-level deep query against database.
