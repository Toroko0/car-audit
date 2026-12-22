# Candidate: Using SMS Codes as Sole Multi-Factor Auth Exposes SIM-Swap Takeover
Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: Relying strictly on SMS text-message codes for banking or primary email logins leaves accounts exposed to social-engineered SIM-swap attacks targeting telecom support. Upgrade critical accounts to hardware security keys, passkeys, or authenticator apps and place a carrier port-out lock on mobile lines.
Source Context: personal account security hardening
Evidence: Migrating high-value accounts off SMS onto authenticator TOTP and passkeys neutralizes SIM-swap interception risks.
