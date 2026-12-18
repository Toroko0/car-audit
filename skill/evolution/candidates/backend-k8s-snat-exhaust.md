# Candidate: SNAT Port Exhaustion
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Use connection pooling and keepalive to external APIs to prevent SNAT (Source Network Address Translation) port exhaustion on Kubernetes nodes.
Source Context: External API integration
Evidence: Pods lost internet access because the host node exhausted its 65,535 ephemeral ports making short-lived HTTP requests.
