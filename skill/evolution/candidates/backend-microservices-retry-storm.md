# Candidate: Synchronous Retry Storm
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Add jitter to exponential backoff algorithms to prevent synchronized retry storms that effectively DDoS downstream dependencies.
Source Context: Background worker retry logic
Evidence: A 5-second database blip resulted in 10,000 workers instantly retrying at the exact same moment, taking the DB down again.
