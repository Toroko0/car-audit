# Candidate: Unverified Email Account Takeover
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Never automatically link a social SSO login (e.g., Google/GitHub) to an existing account via email unless the identity provider guarantees the email is verified.
Source Context: Social login flow
Evidence: An attacker created a fake GitHub account with a victim’s email, logged into the app, and gained full control of the victim’s dashboard.
