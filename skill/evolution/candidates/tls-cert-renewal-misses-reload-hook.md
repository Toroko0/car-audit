# Candidate: Automated TLS Certificate Renewal Misses Service Reload Hook
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Pair every automated certificate renewal job with a verified reload hook and an external expiry probe against the live TLS endpoint. Updating certificate files on disk without reloading the reverse proxy leaves the old certificate served in memory until an outage occurs.
Source Context: Edge reverse proxy renewing TLS certificates on disk via a scheduled daemon
Evidence: Disk certificates renewed cleanly 30 days before expiry, yet clients hit expired certificate errors because the proxy never reloaded; adding a post-renewal reload hook and live endpoint expiry alert resolved the gap.
