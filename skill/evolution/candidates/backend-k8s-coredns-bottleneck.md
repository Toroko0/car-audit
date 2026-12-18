# Candidate: CoreDNS Bottleneck
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Enable NodeLocal DNSCache in large Kubernetes clusters to prevent CoreDNS from becoming a bottleneck during traffic spikes.
Source Context: Cluster DNS resolution
Evidence: Internal service communication timed out due to 5-second DNS lookup delays under heavy load.
