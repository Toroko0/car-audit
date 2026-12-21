# Candidate: Stateless Deployment Without Disruption Budget
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: When multi-replica services omit a PodDisruptionBudget, voluntary node drains during cluster upgrades can terminate all healthy pods at once; define minAvailable or maxUnavailable on every critical deployment.
Source Context: Planned Kubernetes node pool maintenance causing brief total downtime for an internal API
Evidence: Adding a minAvailable budget kept healthy replicas serving traffic across subsequent rolling drains.