# Candidate: 2PC Coordinator Crash
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Avoid Two-Phase Commit (2PC) over synchronous networks; if the coordinator crashes after the prepare phase, participating databases are locked indefinitely.
Source Context: Distributed SQL transaction
Evidence: The application server crashed during a 2PC commit, leaving the inventory database locked for 3 hours.
