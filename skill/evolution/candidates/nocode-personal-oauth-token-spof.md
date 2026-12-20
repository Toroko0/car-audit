# Candidate: No-Code Automations Hardcoding Personal User Account Tokens
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Authenticating production workflow integrations under an individual employee's OAuth login breaks critical pipelines instantly the moment that person leaves or resets their password. Bind every shared automation to a dedicated service account with scoped least-privilege tokens.
Source Context: team no-code workflow governance
Evidence: Offboarding account deactivation unexpectedly disables customer-facing form routing and billing alerts.
