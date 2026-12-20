# Candidate: Federation Schema Clash
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Strictly namespace types and enums across GraphQL subgraphs to prevent schema composition failures when merging the federated supergraph.
Source Context: Apollo Federation architecture
Evidence: The gateway failed to start because the `Product` service and the `Billing` service both defined a conflicting `Status` enum.
