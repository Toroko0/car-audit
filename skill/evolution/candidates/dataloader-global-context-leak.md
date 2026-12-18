# Candidate: DataLoader Global Context Leak
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Instantiating a singleton DataLoader instance across HTTP requests instead of creating a fresh instance per request causes batching caches to leak private data across user sessions. Fix: Instantiate all DataLoader instances strictly within the per-request HTTP context middleware and destroy them upon request completion.
Source Context: batching database queries in a Node.js GraphQL server using DataLoader.
Evidence: User A receives User B's private account details because DataLoader returned a cached response from User B's previous request.
