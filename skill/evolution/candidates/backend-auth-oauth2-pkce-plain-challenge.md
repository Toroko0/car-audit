# Candidate: OAuth2 PKCE Code Challenge Method Plain Downstream Interception

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Allowing code_challenge_method plain in OAuth2 PKCE flows exposes authorization codes to eavesdropping on mobile custom URI schemes. Enforce code_challenge_method S256 SHA-256 code verifier transformation.
Source Context: OAuth2 PKCE authorization server endpoint
Evidence: Intercepted authorization code was exchanged for access token because plain code challenge matched verifier.
