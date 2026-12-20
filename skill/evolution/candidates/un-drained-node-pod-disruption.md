# Candidate: Un-Drained Node Pod Disruption
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Evicting Kubernetes nodes during rolling cluster upgrades without defining PodDisruptionBudgets (PDB) allows all replicas of a microservice to be terminated concurrently. Fix: Define explicit PodDisruptionBudget manifests specifying minAvailable or maxUnavailable for all critical workloads.
Source Context: executing automated node pool upgrades on a production GKE cluster.
Evidence: A rolling node upgrade evicts all 3 active pods of the authentication service at the same millisecond, causing 5 minutes of total user login failure.
