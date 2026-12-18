# Candidate: Stale Roles in JWT
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Do not encode highly mutable permissions or roles directly in long-lived JWTs. Fetch fine-grained permissions dynamically at the resource server.
Source Context: JWT authorization middleware
Evidence: An employee who was demoted retained administrative privileges for 8 hours until their JWT expired.
