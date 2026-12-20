# Candidate: Stale State Updates
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Use entity versioning or sequence numbers in API payloads to reject updates based on stale client state (Optimistic Concurrency).
Source Context: Collaborative document editing
Evidence: User A overwrote User B’s changes because they submitted an update based on data fetched 10 minutes prior.
