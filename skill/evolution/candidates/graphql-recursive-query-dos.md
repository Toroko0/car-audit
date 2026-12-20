# Candidate: GraphQL Recursive Query DoS
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Exposing a GraphQL endpoint without enforcing query depth or query complexity validation allows malicious clients to issue deeply nested recursive queries that exhaust server CPU and RAM. Fix: Integrate query depth limiting (e.g., max depth=5) and query complexity analysis middleware to reject expensive queries before execution.
Source Context: deploying a public GraphQL API for a social networking platform.
Evidence: An attacker sends a 1,000-level nested query requesting user { friends { friends { friends ... } } }, causing the GraphQL server to crash with a stack overflow.
