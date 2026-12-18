# Candidate: Cascading Liveness Failure
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Isolate liveness probes from downstream dependencies to prevent cascading pod restarts during external outages.
Source Context: Kubernetes deployment liveness probe
Evidence: A temporary Redis blip caused Kubernetes to kill and restart all web pods simultaneously.
