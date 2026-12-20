# Candidate: CFS CPU Throttling
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Set CPU requests for baseline usage but remove strict CPU limits for latency-sensitive applications to avoid CFS throttling.
Source Context: Latency-sensitive microservice
Evidence: The application experienced 200ms latency spikes because it hit its CPU limit and was throttled by the Linux kernel.
