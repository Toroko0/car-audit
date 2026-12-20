# Candidate: Kubernetes livenessProbe checking downstream dependencies

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Pointing a Kubernetes `livenessProbe` at external databases or downstream services causes cascading pod restarts during transient dependency outages. Keep `livenessProbe` strictly local to process liveness and use `readinessProbe` for dependency checks.
Source Context: Containerized microservice deployment in Kubernetes
Evidence: When a shared database blips, failing liveness probes kill healthy pods simultaneously, amplifying load on recovery.
