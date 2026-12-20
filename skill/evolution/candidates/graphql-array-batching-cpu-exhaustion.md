# Candidate: GraphQL Array Batching CPU Exhaustion
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Reject GraphQL requests that batch an excessive number of queries in a single JSON array to bypass individual query complexity limits and cause CPU starvation.
Source Context: GraphQL server handling array-based request payloads
Evidence: Attackers submitted a single HTTP request containing 500 complex queries in a JSON array, bypassing the single-query depth limit and crashing the server.