# Candidate: SMS Two-Factor Authentication Exposed to SIM Swaps
Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: Relying on SMS codes as the primary two-factor authentication method for primary email, banking, or password managers leaves accounts vulnerable to SIM-swap attacks. Upgrade critical accounts to hardware security keys or app-based TOTP.
Source Context: Personal account security hardening
Evidence: Attackers bypass SMS-based 2FA by socially engineering mobile carriers into porting the victim's phone number
