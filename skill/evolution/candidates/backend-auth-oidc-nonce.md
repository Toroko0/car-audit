# Candidate: Missing OIDC Nonce Validation
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Always generate, store, and rigorously validate the `nonce` parameter in OIDC flows to prevent CSRF and replay attacks.
Source Context: OAuth2 / OIDC login callback
Evidence: An attacker intercepted an authorization code and replayed the login flow on a victim browser.
