# Candidate: Immutable PII Deletion (GDPR)
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Use crypto-shredding (encrypting PII and throwing away the key) for event-sourced systems to comply with GDPR Right to be Forgotten without altering immutable event logs.
Source Context: Event store containing user data
Evidence: The company struggled to comply with a GDPR deletion request because the user's email was hardcoded into immutable historical events.
