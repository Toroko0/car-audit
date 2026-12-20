# Candidate: Distributed Queue Poison Messages Blocking Healthy Partitions
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Retrying malformed messages indefinitely at the head of a queue halts downstream consumer progress for unrelated valid jobs. Configure a bounded maximum receive count that routes failing payloads automatically to a dead-letter queue with alerting and replay tooling.
Source Context: asynchronous message queue consumer reliability
Evidence: A single unparseable payload loops endlessly across consumer retries until a dead-letter policy isolates it.
