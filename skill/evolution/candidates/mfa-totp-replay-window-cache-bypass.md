# Candidate: Lack of Single-Use Cache on TOTP Verification Permits Window Code Replay

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Verifying 6-digit TOTP codes against current time steps without recording recently used tokens within the time window permits replay attacks; store verified TOTP codes in a short-lived cache to enforce single-use verification.
Source Context: Two-factor authentication verification service
Evidence: Intercepted 6-digit TOTP code was successfully replayed twice within the 30-second validity window.
