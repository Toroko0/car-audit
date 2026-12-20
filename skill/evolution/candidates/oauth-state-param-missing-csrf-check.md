# Candidate: OAuth Callback Missing Constant-Time State Validation
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Omitting server-side validation of the OAuth state parameter on the authorization callback exposes users to login CSRF where an attacker binds their own account to the victim's browser session. Generate a cryptographically random state bound to the initiating session and verify it before exchanging the code.
Source Context: oauth authorization code callback handler
Evidence: An attacker-initiated authorization code completes login on a victim's browser when the callback handler skips comparing the returned state against the session cookie.
