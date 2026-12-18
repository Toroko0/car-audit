# Candidate: Infinite DLQ Redrive
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Implement a maximum receive count and ensure redrive scripts do not unconditionally push poison pills back into the main queue.
Source Context: Dead Letter Queue management
Evidence: An automated script moved malformed events back to the main queue, where they immediately crashed the workers and returned to the DLQ.
