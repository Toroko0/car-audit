# Candidate: Kubernetes Liveness Probe Checking External DB
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Pointing Kubernetes liveness probes at external dependencies restarts otherwise healthy application pods during transient DB hiccups and worsens recovery load. Reserve liveness checks for local process deadlock and put dependencies in readiness probes.
Source Context: Kubernetes production probe configuration
Evidence: Brief database failover triggers cascading CrashLoopBackOff restarts across the entire web fleet.
