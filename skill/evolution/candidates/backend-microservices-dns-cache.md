# Candidate: DNS Cache Poisoning Dead IP
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Respect DNS TTLs in application-level connection pools and force re-resolution if connections repeatedly fail.
Source Context: Service discovery via internal DNS
Evidence: After a pod restart, the caller service kept sending traffic to the old IP because the DNS cache was infinite.
