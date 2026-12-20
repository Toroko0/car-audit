# Candidate: Missing Apollo Cache IDs
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure all GraphQL responses include unique ID fields so the client-side normalized cache can correctly merge and update entities.
Source Context: Apollo client local caching
Evidence: Mutating a user profile did not update the UI because the query lacked the ID field required for cache normalization.
