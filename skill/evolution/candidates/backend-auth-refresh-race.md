# Candidate: Refresh Token Race Condition
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Implement a short grace period (e.g., 30 seconds) for rotated refresh tokens to accommodate concurrent network requests from the same client.
Source Context: SPA token rotation flow
Evidence: When opening the app in two tabs simultaneously, one tab rotated the refresh token, causing the other tab's request to fail and log the user out.
