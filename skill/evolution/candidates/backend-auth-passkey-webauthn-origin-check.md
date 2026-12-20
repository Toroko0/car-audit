# Candidate: Passkey WebAuthn ClientDataJSON Origin Mismatch Bypass

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Relying on browser origin headers without strictly checking clientDataJSON.origin in WebAuthn registration and authentication assertions enables phishing relays. Verify clientDataJSON.origin matches expected RP origin domain.
Source Context: WebAuthn passkey authentication server verification handler
Evidence: Passkey assertion generated on phishing domain was accepted because backend failed to check clientDataJSON.origin.
