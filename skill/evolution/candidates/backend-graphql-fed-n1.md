# Candidate: Cross-Subgraph N+1
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Optimize cross-subgraph entity resolution (e.g., `__resolveReference`) by batching requests, as naive federation routing can cause massive N+1 network storms.
Source Context: Federated entity resolution
Evidence: Fetching a list of 50 users and their reviews triggered 50 independent HTTP requests from the Gateway to the Reviews subgraph.
