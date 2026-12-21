# Candidate: No-Code Automations Hardcode Personal User Accounts as Connections
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Authenticate business-critical no-code workflows with dedicated shared service accounts rather than individual employees' personal OAuth tokens. Offboarding a single teammate immediately breaks every pipeline tied to their login.
Source Context: Sales operations losing twenty live automations the day an ops analyst changed roles
Evidence: Disabling the departing account halted CRM syncs overnight; migrating connections onto dedicated service identities stopped offboarding breakage.
