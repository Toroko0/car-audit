# Candidate: Container Running as Root
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Always specify a non-root USER instruction in Dockerfiles to limit the blast radius of container escape vulnerabilities.
Source Context: Application container image
Evidence: A vulnerability in the image processing library allowed an attacker to overwrite host system binaries via volume mounts.
