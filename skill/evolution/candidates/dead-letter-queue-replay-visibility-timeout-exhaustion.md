# Candidate: Dead Letter Queue Replay Visibility Timeout Exhaustion

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Replaying dead-lettered messages into main queues without resetting attempt counters or adjusting visibility timeouts triggers immediate re-quarantine; reset delivery attempt metadata and use isolated replay worker pools.
Source Context: Event-driven message queue dead-letter management service
Evidence: 15,000 dead-lettered payment events replayed to main topic were immediately re-sent to DLQ because message header attempt count triggered max-retry limit on first evaluation.
