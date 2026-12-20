# Candidate: OAuth2 Redirect URI Path Traversal Whitelist Bypass

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Prefix string matching on OAuth2 redirect_uri without strict URL parsing allows path traversal bypasses. Validate redirect_uri using exact URL equality against pre-registered URIs.
Source Context: OAuth2 authorization server request validator
Evidence: Attacker bypassed path prefix check using path traversal sequence to leak authorization code.
