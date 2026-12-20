# Candidate: K8s Cont Non Root User Enforcement
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Avoid running container processes as the default root user in Dockerfiles.
Source Context: Container image build Dockerfile
Evidence: Container escape vulnerability granted attacker host root access.
