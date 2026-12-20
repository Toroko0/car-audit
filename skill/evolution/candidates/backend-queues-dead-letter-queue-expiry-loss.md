# Candidate: Dead-Letter Queue Unmonitored Message Expiry Loss

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Routing failed messages to Dead-Letter Queues without setting up queue length alert thresholds or message retention policies causes dead-lettered events to be silently purged. Set up alerts on DLQ queue length metrics.
Source Context: Message broker DLQ monitoring and alert pipeline
Evidence: 5,000 failed payment notification events expired and were deleted from DLQ after 14 days without team notification.
