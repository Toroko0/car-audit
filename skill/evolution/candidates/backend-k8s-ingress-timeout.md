# Candidate: Ingress Timeout Mismatch
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Ensure ingress controller timeouts are slightly longer than application server timeouts to prevent opaque 504 Gateway Timeouts.
Source Context: Nginx ingress configuration
Evidence: The ingress dropped the connection at 60s, but the app finished at 61s, leaving the user with an error despite success.
