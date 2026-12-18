# Candidate: Unbounded JWT Expiry
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Set short expiration times on JWTs (e.g., 15 minutes) and implement refresh token rotation to limit exposure window.
Source Context: Session token generation
Evidence: A stolen access token remained valid indefinitely because the expiry claim was completely omitted.
