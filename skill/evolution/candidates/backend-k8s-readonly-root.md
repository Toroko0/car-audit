# Candidate: Mutable Container Filesystem
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Enforce a read-only root filesystem for containers and mount explicit temporary volumes for necessary runtime writes.
Source Context: Kubernetes pod security context
Evidence: An attacker dropped a persistent webshell script into the application directory because the filesystem was writable.
