# Candidate: Docker Container Running as Root User
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Avoid running container processes as the default root user; explicitly create and switch to a non-privileged user in Dockerfiles and enforce `runAsNonRoot: true` in Kubernetes manifests.
Source Context: Container image build Dockerfile definition
Evidence: A container escape vulnerability allowed an attacker who compromised the web application process to gain root access on the underlying cloud host machine.
