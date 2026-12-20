# Candidate: OAuth Redirect URI Subdomain Pattern Matching Allows Token Exfiltration

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Validating OAuth 2.0 `redirect_uri` parameters using loose domain prefix or wildcard pattern matching allows attackers to register domain variants and exfiltrate authorization codes; enforce exact string equality against pre-registered callback URLs.
Source Context: Identity provider OAuth 2.0 authorization server redirect validator
Evidence: Authorization server accepted callback URL matching partial prefix, enabling authorization code redirection to external host.
