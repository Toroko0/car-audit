# Candidate: TLS Certificate Expiration Monitoring
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Expired TLS certificates cause unexpected production downtime and client trust errors; automate pre-expiration certificate rotation monitoring.
Source Context: edge proxy termination gateway serving external client TLS connections
Evidence: Expired wildcard certificate caused total outage for client applications accessing API gateway
