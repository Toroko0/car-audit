# Candidate: SWR Query Key Mutation Stale Cache Invalidation Failure

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Mutating entity records on the server without explicitly invalidating or revalidating matching SWR or React Query cache keys leaves users seeing stale cached data. Call mutate or invalidateQueries after successful API mutations.
Source Context: Client-side entity update mutation handler
Evidence: Updating user profile name succeeded on backend but profile header rendered old name until manual page reload.
