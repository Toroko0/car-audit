# Candidate: JWT None Algorithm Vulnerability
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Enforce asymmetric signature validation by strictly hardcoding the expected algorithm list during verification. Reject "none" alg headers.
Source Context: Auth middleware for REST API
Evidence: Static analysis flagged JWT library accepting unsigned tokens when alg header is manipulated.
