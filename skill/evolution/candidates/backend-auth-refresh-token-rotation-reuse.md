# Candidate: Refresh Token Family Rotation Reuse Detection Omission

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Refreshing access tokens without invalidating previous refresh tokens in a family tree allows compromised refresh tokens to stay active indefinitely. Revoke the entire refresh token family immediately when token reuse is detected.
Source Context: OAuth2 refresh token exchange endpoint and session storage
Evidence: Replaying an old refresh token issued new access tokens instead of triggering automated family revocation.
