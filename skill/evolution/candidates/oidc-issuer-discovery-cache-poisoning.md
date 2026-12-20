# Candidate: Dynamic OIDC Discovery Endpoint Caching Enables Issuer Spoofing

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Fetching and caching OpenID Connect discovery documents based on user-supplied issuer URLs without strict domain allowlisting allows metadata spoofing and untrusted signing key injection; restrict dynamic issuer discovery to explicit trusted provider domains.
Source Context: Multi-tenant OIDC authentication service provider
Evidence: Service fetched JWKS keys from attacker-controlled issuer URL supplied in tenant parameter, validating forged ID tokens.
