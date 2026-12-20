# Candidate: OAuth Callback Session Drop via SameSite Strict
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Setting SameSite Strict on authentication cookies drops session headers on top level cross site GET redirects -> Use SameSite Lax for session cookies supporting OAuth callback navigations.
Source Context: Identity provider integration receiving OAuth authorization code callback redirects
Evidence: Browsers omit SameSite Strict cookies on incoming top level cross site GET redirects, unauthenticating callback state
