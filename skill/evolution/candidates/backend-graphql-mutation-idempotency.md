# Candidate: Non-Idempotent GraphQL Mutations
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Require a unique client-generated mutationId parameter on state-changing GraphQL mutations to enforce idempotency.
Source Context: GraphQL checkout mutation
Evidence: A flaky mobile connection caused the client to retry the mutation, resulting in the user being billed twice.
