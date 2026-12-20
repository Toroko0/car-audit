# Candidate: Queue Workers Acknowledging Messages Before Persistence Completes
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Using auto-acknowledge mode on message brokers deletes jobs from the queue the instant a worker receives them, silently losing data if the process crashes or OOMs before writing results. Acknowledge messages explicitly only after database writes commit successfully.
Source Context: reliable background queue worker
Evidence: Container restarts during active processing permanently drop unpersisted jobs under auto-ack consumer configurations.
