# Candidate: GraphQL Resolver N Plus One
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Implement DataLoader pattern in GraphQL resolvers to batch and cache database requests for nested relational fields.
Source Context: Product catalog graph interface
Evidence: Querying 50 products with their reviews triggered 51 synchronous database queries.
