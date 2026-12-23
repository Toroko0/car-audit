# Candidate: No-Code Workflows Defaulting to Naive Local Timestamps Across Apps

Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Passing unformatted date strings without explicit timezone offsets lets workflow engines silently interpret triggers in account-default zones, shifting scheduled alerts and billing cutoffs by hours. Normalize all timestamps to ISO 8601 UTC inside the first transform step and format only at final display.
Source Context: automated operational scheduling bridges connecting CRM forms and billing spreadsheets
Evidence: Observed in reliability reviews of multi-step webhook workflows running across distributed regional teams
