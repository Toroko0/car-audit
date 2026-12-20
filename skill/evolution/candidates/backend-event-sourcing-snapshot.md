# Candidate: Missing Event Snapshots
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Implement periodic state snapshots for event-sourced aggregates to prevent extremely long replay times when loading entities with thousands of events.
Source Context: Event-sourced banking ledger
Evidence: Loading a high-volume trading account took 30 seconds because the system had to sequentially apply 50,000 historical transaction events.
