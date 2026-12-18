# Candidate: OAuth2 Authorization Code Flow Missing State Parameter CSRF

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Omitting CSRF state parameter verification during OAuth2 authorization code callbacks allows attackers to bind malicious external accounts to legitimate victim sessions. Enforce cryptographically binding session-tied state parameters.
Source Context: OAuth2 authorization code callback endpoint handler
Evidence: Attacker tricking victim to open authorization callback URL bound attacker social profile to victim account.
