# Candidate: GraphQL Alias Amplification
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Enforce strict query complexity analysis that accurately scores and limits the use of GraphQL aliases to prevent CPU exhaustion attacks.
Source Context: GraphQL API gateway
Evidence: An attacker bypassed the depth limit by requesting the same expensive relational field 1,000 times using different aliases in a single query.
