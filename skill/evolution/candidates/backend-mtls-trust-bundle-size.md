# Candidate: Massive Trust Bundle
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Keep TLS trust bundles small by relying on intermediate CAs; passing a massive list of allowed client certificates directly in the handshake increases latency and overhead.
Source Context: API Gateway mTLS termination
Evidence: The TLS handshake took 400ms because the server transmitted a 500KB list of accepted Certificate Authorities.
