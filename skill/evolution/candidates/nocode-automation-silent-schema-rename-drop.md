# Candidate: Unmonitored No-Code Automations Fail Silently After Schema Renames
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Building cross-app webhook automations without error-alert routing lets field renames in an upstream spreadsheet or CRM silently drop records for weeks. Route failed automation runs to a monitored alert channel and bind integrations to stable field IDs rather than display labels.
Source Context: no-code operations automation workflows
Evidence: Renaming a form column header halted lead-sync automations for nine days before sales noticed the missing pipeline entries.
