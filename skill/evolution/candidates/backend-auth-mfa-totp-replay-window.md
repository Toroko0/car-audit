# Candidate: MFA TOTP Passcode Replay Window Double Submission

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Accepting Time-based One-Time Password codes without recording used time steps within the 30-second window allows credential replay attacks. Store used TOTP codes in a cache until the time window expires.
Source Context: Multi-factor authentication TOTP verification handler
Evidence: Intercepted 6-digit TOTP code replayed 10 seconds later successfully authenticated a second session.
