# Candidate: Strict Readiness DB Dependency
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Avoid failing readiness probes solely based on downstream database connectivity, unless the application is completely useless without it (prevents cascading rollout failures).
Source Context: Kubernetes readiness probe
Evidence: A 5-second database network blip caused Kubernetes to remove all web pods from the service endpoint, resulting in a total outage.
