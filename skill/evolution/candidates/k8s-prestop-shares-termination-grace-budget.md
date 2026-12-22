# Candidate: Kubernetes preStop Hook Shares terminationGracePeriodSeconds Budget
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Size `terminationGracePeriodSeconds` strictly greater than the `preStop` hook duration plus worst-case `SIGTERM` drain time; Kubernetes counts `preStop` against the same grace period before sending `SIGKILL`.
Source Context: Containerized HTTP service using a `preStop` delay for load-balancer draining
Evidence: When a `preStop` sleep consumes 20 seconds of the default 30-second grace period, the application has only 10 seconds to drain active requests before forced `SIGKILL`.
