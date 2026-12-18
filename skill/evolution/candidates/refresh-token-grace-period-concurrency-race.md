# Candidate: Concurrent Refresh Token Requests During Grace Period Cause Unexpected Family Revocation

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Imposing strict single-use refresh token rotation without a short atomic grace period causes legitimate concurrent mobile requests to trigger false-positive token family revocation; implement an atomic grace period where the previous refresh token returns the current valid token pair.
Source Context: Distributed OAuth token endpoint handling concurrent mobile app refresh requests
Evidence: Parallel API calls on mobile app startup submitted identical refresh tokens, triggering security reuse detection and logging out active sessions.
