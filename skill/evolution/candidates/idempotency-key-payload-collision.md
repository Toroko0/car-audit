# Candidate: Idempotency Key Payload Collision
Target: playbooks/technology/software/backend/microservices-and-distributed-systems.md
Rule: Storing idempotency keys without hashing and verifying the associated request payload allows clients to reuse keys for completely different requests, returning stale cached responses. Fix: Store the SHA-256 hash of the request body alongside the idempotency key and reject requests if the key matches but the payload hash differs.
Source Context: implementing an API gateway idempotency filter for payment transactions.
Evidence: A client sends a  payment request with key 'abc', then sends a ,000 request with the same key 'abc', receiving the cached  receipt instead of processing the transaction.
