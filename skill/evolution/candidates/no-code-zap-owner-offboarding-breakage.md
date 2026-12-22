# Candidate: No-Code Zap Owner Offboarding Breakage
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Authenticating critical business automations using a single employee's personal OAuth token breaks workflows immediately when that account is deactivated during offboarding; bind shared automations to dedicated service accounts owned by the team.
Source Context: Shared operations automation account hygiene
Evidence: Lead routing stopped silently for three days after a departed employee's mailbox token expired on offboarding.
