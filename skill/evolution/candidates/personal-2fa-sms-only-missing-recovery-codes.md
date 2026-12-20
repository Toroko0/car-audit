# Candidate: Single-Device MFA Without Stored Recovery Codes Causes Lockout
Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: Enabling app-based two-factor authentication on a single phone without archiving offline recovery codes or registering a backup security key locks owners out permanently upon device loss or factory reset. Export one-time recovery codes into encrypted offline storage whenever enabling MFA.
Source Context: Personal account security and password manager hardening checklist
Evidence: A cracked and replaced phone leaves primary email and cloud storage inaccessible for weeks due to missing backup recovery codes.
