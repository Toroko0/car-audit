# Candidate: Changing a compromised password without revoking active refresh sessions

Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: Updating an account password after a suspected breach leaves existing session cookies and refresh tokens valid on attacker devices for days or weeks. Trigger global sign-out across all devices and revoke authorized third-party app tokens immediately after rotating the password.
Source Context: Individual responding to a suspected credential compromise on primary accounts
Evidence: Persistent session tokens remain usable until explicitly invalidated during remediation
