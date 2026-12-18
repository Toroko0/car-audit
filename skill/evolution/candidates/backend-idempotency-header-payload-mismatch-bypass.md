# Candidate: Idempotency-Key Cache Collision via Unhashed Payload Mutation

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Caching HTTP responses solely by Idempotency-Key header without hashing the request body and HTTP path permits clients to replay a cached 200 OK response against mutated payloads, executing fraudulent state modifications.
Source Context: Financial API mutation endpoint processing payment requests
Evidence: Endpoint returns cached payment confirmation for different recipient when re-using same Idempotency-Key header
