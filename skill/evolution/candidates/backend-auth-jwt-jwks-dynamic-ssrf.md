# Candidate: JWT JWKS Endpoint Dynamic URL SSRF Vulnerability

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Resolving JSON Web Key Sets dynamically from un-validated client JWT jku header URLs enables Server-Side Request Forgery and internal key injection. Restrict JWKS resolution to pre-configured trusted identity provider domains.
Source Context: JWT verification engine dynamically fetching public keys
Evidence: Attacker set jku header to internal metadata IP, causing server to fetch keys from cloud IMDS.
