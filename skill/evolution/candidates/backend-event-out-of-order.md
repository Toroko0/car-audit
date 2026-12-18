# Candidate: Out of Order Webhooks
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Implement state machines or version vectors to reject older payload versions if a newer payload has already been processed.
Source Context: External payment webhook handler
Evidence: A delayed authorized webhook overwrote the captured status because it arrived 5 minutes late.
