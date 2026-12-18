# Candidate: Missing Certificate Revocation
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Implement OCSP stapling or active CRL (Certificate Revocation List) checks to ensure compromised mTLS client certificates are immediately rejected.
Source Context: Zero-trust network boundaries
Evidence: An attacker extracted a client certificate from a stolen laptop and successfully accessed internal APIs for weeks because revocation checks were disabled.
