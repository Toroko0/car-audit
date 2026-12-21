# Candidate: SMS Two-Factor Codes Expose Critical Accounts to SIM Swap Attacks
Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: Replace SMS-based two-factor authentication on email, banking, and password-manager accounts with hardware security keys or authenticator apps, and store printed recovery codes offline. Phone-number hijacking bypasses text-message codes remotely without physical device access.
Source Context: Personal security audit upgrading primary email and financial accounts from SMS OTP
Evidence: Moving high-value accounts to phishing-resistant passkeys and app-based TOTP with offline backup codes closed the SIM-swap takeover vector permanently.
