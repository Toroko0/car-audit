# Candidate: Missing PKCE on Mobile
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Enforce PKCE (Proof Key for Code Exchange) on all OAuth2 authorization code flows, especially for public clients like mobile apps.
Source Context: Mobile app OAuth login
Evidence: A malicious app intercepted the custom URI scheme and stole the authorization code.
