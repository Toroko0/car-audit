# Candidate: JWT Token Signature Validation Acceptance of none Algorithm

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Allowing the JWT header algorithm alg none or failing to enforce explicit allowed signature algorithms allows unauthenticated attackers to forge arbitrary claims. Pin JWT signature verification algorithms explicitly.
Source Context: JWT auth middleware token parsing and verification step
Evidence: Modifying JWT header to alg none bypassed signature validation and granted admin privileges.
