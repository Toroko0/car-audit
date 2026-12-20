# Candidate: DataLoader Memory Leak
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Instantiate a new DataLoader instance per individual HTTP request, never globally across the server, to prevent cross-request data leakage and OOM.
Source Context: Apollo Server context setup
Evidence: User A saw User B's private data because the globally instantiated DataLoader cached the database row across different requests.
