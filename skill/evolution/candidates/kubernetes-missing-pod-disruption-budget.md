# Candidate: Kubernetes Missing Pod Disruption Budget
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Always configure a PodDisruptionBudget specifying minimum available replicas for production services to prevent cluster node draining from evicting all application pods simultaneously.
Source Context: Kubernetes cluster workload availability configuration
Evidence: During an automated cloud node rotation, cluster drain evicted all 3 replicas of a critical payment service simultaneously, causing 5 minutes of total user outage.
