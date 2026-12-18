# Candidate: Idempotency Cache TTL Expiration Duplicate Processing

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Setting idempotency key Redis TTL shorter than maximum message queue redelivery or retention windows causes duplicate execution when delayed messages arrive post-expiration; align deduplication TTL to exceed max redelivery delay and combine with persistent DB constraints.
Source Context: Microservices idempotent consumer cache service
Evidence: SQS delayed redelivery of an order creation message 24 hours later succeeded because Redis idempotency key had expired after 12 hours, resulting in duplicate order creation.
