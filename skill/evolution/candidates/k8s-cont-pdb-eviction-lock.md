# Candidate: K8s Cont PDB Eviction Lock
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Configure PodDisruptionBudgets for production services during node drain events.
Source Context: Cluster workload availability config
Evidence: Node rotation evicted all replicas simultaneously causing total service outage.
