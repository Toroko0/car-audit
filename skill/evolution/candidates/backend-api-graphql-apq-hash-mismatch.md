# Candidate: GraphQL Automatic Persisted Queries Hash Mismatch Cache Miss

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Computing SHA-256 hashes for GraphQL Automatic Persisted Queries without normalizing whitespace and field order causes cache misses across different client SDK builds. Canonicalize query strings before hashing APQ keys.
Source Context: GraphQL APQ gateway cache lookup layer
Evidence: Un-normalized queries generated differing hashes on web vs mobile, causing 100% APQ cache misses.
