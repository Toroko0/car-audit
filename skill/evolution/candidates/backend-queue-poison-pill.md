# Candidate: Poison Pill Message Loop
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Ensure deserialization failures in consumers instantly route the message to a Dead Letter Queue (DLQ). Avoid endless requeuing loops.
Source Context: SQS consumer processing events
Evidence: A malformed JSON message blocked processing for a shard because the worker crashed before ACKing.
