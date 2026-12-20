# Candidate: Stale Endpoint Cache
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Implement active health checking and low TTLs in service discovery client caches to prevent routing traffic to dead, terminated instances.
Source Context: Client-side load balancing
Evidence: After a deployment, 10% of requests failed for 5 minutes because a caller service cached the IPs of the terminated old pods.
