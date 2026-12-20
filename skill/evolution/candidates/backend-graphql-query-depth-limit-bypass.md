# Candidate: GraphQL Fragment Cycle Query Depth Limit Bypass

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Naive AST depth calculators that evaluate query depth without resolving inline fragment references or directive aliases permit deeply nested cyclic GraphQL queries to bypass depth filters and exhaust server call stacks.
Source Context: Public GraphQL gateway enforcing query complexity and depth guards
Evidence: Server stack overflow crash from 500-level nested fragment selection bypassing max depth cap of 10
