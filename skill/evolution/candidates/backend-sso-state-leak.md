# Candidate: Leaked OAuth State
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Store the OAuth state parameter in a secure, HttpOnly, SameSite=Lax cookie rather than localStorage to prevent XSS exfiltration.
Source Context: OAuth callback verification
Evidence: An XSS payload stole the state parameter from localStorage, enabling the attacker to forge a complete login flow.
