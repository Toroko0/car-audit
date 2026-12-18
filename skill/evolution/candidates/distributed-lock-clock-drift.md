# Candidate: Distributed Lock Clock Drift
Target: playbooks/technology/software/backend/microservices-and-distributed-systems.md
Rule: Relying on local system clock time for lease expiration in distributed locks (like Redis Redlock) without fencing tokens leads to split-brain data corruption when NTP clock drift occurs. Fix: Attach monotonic incrementing fencing tokens to all lock acquisitions and validate token sequence on downstream database writes.
Source Context: acquiring a distributed lock to execute a single-instance cron job across Kubernetes pods.
Evidence: Two separate pods acquire the lock simultaneously because Pod A's system clock jumped backward by 2 seconds via NTP, causing duplicate billing runs.
