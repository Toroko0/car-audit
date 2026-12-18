# Candidate: Failed Cert Rotation
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Automate mTLS certificate rotation and ensure the infrastructure supports overlapping validity periods to prevent immediate connection drops.
Source Context: Service mesh mTLS configuration
Evidence: All internal microservice communication halted at midnight because the root CA expired and the new certificates were not distributed.
