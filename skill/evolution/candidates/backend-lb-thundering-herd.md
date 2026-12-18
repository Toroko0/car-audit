# Candidate: Thundering Herd on Startup
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Implement warm-up periods or slow-start load balancing algorithms so new instances are not immediately crushed by traffic.
Source Context: Auto-scaling group scale out
Evidence: New pods immediately crashed upon becoming ready because the load balancer instantly sent them 1,000 requests.
