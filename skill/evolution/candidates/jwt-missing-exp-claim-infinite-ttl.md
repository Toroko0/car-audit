# Candidate: JWT Missing Exp Claim Infinite TTL
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Reject JSON Web Tokens (JWTs) that omit the `exp` (expiration time) claim during validation to prevent the acceptance of never-expiring access tokens.
Source Context: JWT validation middleware on protected API routes
Evidence: A leaked access token was successfully replayed two years after issuance because the backend validated the cryptographic signature but failed to strictly enforce the presence of the `exp` claim.