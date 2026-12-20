# Candidate: Massive Job Payloads
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Store large payload data in a database or object storage and pass only the reference ID in the job queue message.
Source Context: Redis-backed job queue
Evidence: The queue crashed out of memory because a developer passed a 5MB base64 image directly in the job arguments.
