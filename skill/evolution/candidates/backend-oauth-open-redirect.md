# Candidate: Open Redirect in Callback
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Strictly validate the redirect_uri parameter against a hardcoded allowlist to prevent open redirect phishing attacks.
Source Context: SSO Gateway
Evidence: Attackers modified the redirect_uri to steal authorization tokens by bouncing users to a malicious domain.
