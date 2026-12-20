# Candidate: Hardcoded JWKS Keys
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Fetch and cache JSON Web Key Sets (JWKS) dynamically with automatic background refresh to support seamless upstream key rotation.
Source Context: JWT signature verification
Evidence: All users were locked out when the identity provider rotated their signing keys because the backend had the old key hardcoded.
