# Candidate: Container Resource Quotas Enforcement
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Missing container resource requests and limits lead to noisy-neighbor node exhaustion; enforce mandatory QoS resource quotas.
Source Context: Kubernetes cluster workload deployment running untrusted microservice containers
Evidence: Unbounded memory allocation by single pod caused node OOM killer termination of core services
