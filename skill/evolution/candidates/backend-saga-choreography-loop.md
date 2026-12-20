# Candidate: Choreography Infinite Loop
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Implement strict event tracing and correlation IDs to detect and break circular event dependencies in decentralized Choreography sagas.
Source Context: Decentralized event workflow
Evidence: Service A emitted an event that Service B reacted to, which emitted an event Service A reacted to, causing a massive infinite loop that destroyed the cluster.
