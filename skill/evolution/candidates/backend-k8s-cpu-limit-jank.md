# Candidate: CFS Quota Latency Spike
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Avoid setting strict CPU limits on latency-critical applications; rely on CPU requests for scheduling and allow bursting to prevent CFS throttling.
Source Context: High-throughput API gateway
Evidence: P99 latency spiked to 500ms because the ingress controller hit its CPU limit and was heavily throttled by the Linux Completely Fair Scheduler.
