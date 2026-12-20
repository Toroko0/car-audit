# Candidate: Batching Denial of Service
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Limit the number of operations allowed in a single GraphQL batch request to prevent CPU exhaustion attacks.
Source Context: Apollo Server configuration
Evidence: An attacker sent an array of 10,000 complex queries in one HTTP request, freezing the Node.js event loop.
