# Candidate: JWT Audience Claim Wildcard Subdomain Auth Bypass

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Using wildcard regular expression matches for JWT audience aud validation allows cross-service token replay across subdomains. Enforce strict string equality on expected audience identifiers.
Source Context: Service-to-service JWT authentication middleware
Evidence: Token intended for staging subdomain was accepted by production service due to regex audience matching.
