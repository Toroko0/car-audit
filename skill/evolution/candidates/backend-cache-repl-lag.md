# Candidate: Read Replica Staleness
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Do not rely on asynchronous cache replicas for immediate read-after-write consistency; read from the primary node for critical transactional flows.
Source Context: Distributed Redis cluster
Evidence: A user updated their avatar, but the UI showed the old avatar because the request hit a read replica that was lagging by 50ms.
