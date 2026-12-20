# Candidate: Consumer Database Unique Constraint Idempotency Violation

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Relying on in-memory caches for event deduplication allows duplicate database inserts during worker process restarts or cache evictions. Enforce database-level unique constraints on message idempotency keys.
Source Context: Async event consumer database persistence layer
Evidence: Process restart evicted deduplication cache, causing duplicate message to insert duplicate order row.
