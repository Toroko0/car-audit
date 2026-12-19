# Candidate: Message Queue Retrying Poison-Pill Payloads Forever
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: When a consumer nacks malformed or permanently failing messages back to the main queue without a max-receive count and dead-letter queue, poison pills starve healthy traffic; bound retries and route exhausted messages to a DLQ.
Source Context: Queue worker reliability audit
Evidence: A single malformed event saturated all worker concurrency in an endless retry loop.
