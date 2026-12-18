# Candidate: JWT Stateless Revocation Delay
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Maintain a centralized deny-list cache for revoked tokens to allow immediate access cutoff without DB hits.
Source Context: User logout endpoint
Evidence: Revoked users retained access until token expiry because validation was purely stateless.
