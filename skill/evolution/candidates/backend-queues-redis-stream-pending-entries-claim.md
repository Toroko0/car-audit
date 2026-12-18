# Candidate: Redis Stream Pending Entries List Consumer Leak

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Reading Redis Streams with consumer groups without explicitly acknowledging or claiming stalled messages bloats the Pending Entries List. Implement periodic XCLAIM workers to reassign unacknowledged messages.
Source Context: Redis Stream consumer group message worker
Evidence: Redis memory grew by 2GB over 48 hours due to 500,000 unacknowledged PEL entries.
