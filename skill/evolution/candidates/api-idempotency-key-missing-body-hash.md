# Candidate: Idempotency Keys Missing Request Body Hash Verification
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Replaying an API response purely by matching a client idempotency key without hashing the request body lets accidental key reuse return a stale success response for completely different payloads. Compare a canonical hash of the incoming request body against the stored key record and reject mismatches with 409 or 422.
Source Context: payment and mutation api idempotency
Evidence: Reused idempotency keys paired with updated amounts silently return cached prior receipts when body hashing is omitted.
