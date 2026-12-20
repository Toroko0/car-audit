# Candidate: HSTS Missing Preload Header
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Configure HTTP Strict Transport Security (HSTS) with `includeSubDomains` and `preload` directives on web servers to secure initial HTTP connections against SSL stripping attacks.
Source Context: Reverse proxy HTTP response headers configuration
Evidence: First-time visitors experienced an unencrypted HTTP downgrade redirect before HSTS headers were cached, exposing initial cookies to network interception.
