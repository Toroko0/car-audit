# Candidate: Celery Result Backend Redis Memory Exhaustion
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Explicitly configure task result expiration (`result_expires`) when storing asynchronous task metadata in Redis or databases to prevent unbounded memory accumulation from completed task states.
Source Context: Celery background worker cluster backed by Redis
Evidence: Redis memory usage grew by 15GB per day until OOM eviction killed the cluster because millions of completed task results accumulated without an expiration TTL.