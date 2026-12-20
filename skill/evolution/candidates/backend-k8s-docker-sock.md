# Candidate: Exposed Docker Socket
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Never mount the Docker daemon socket into untrusted containers, as it grants full root-level control over the host node.
Source Context: CI worker container configuration
Evidence: A compromised CI job used the mounted daemon socket to spawn privileged containers and mine cryptocurrency.
