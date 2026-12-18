# Candidate: Resource Fragmentation
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Right-size pod resource requests to prevent node fragmentation, where nodes have plenty of aggregate CPU but no single node has enough contiguous capacity to schedule a large pod.
Source Context: Cluster autoscaler behavior
Evidence: A pod requesting 4 CPUs could not be scheduled, despite the cluster having 12 free CPUs scattered across 6 nearly-full nodes.
