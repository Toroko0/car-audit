# Candidate: Chained No-Code Automations Trigger Infinite Update Loops
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Tag automated record updates with a dedicated source flag and filter workflows to ignore self-generated events before enabling bi-directional syncs. Unfiltered two-way triggers bounce edits infinitely between apps, exhausting task quotas and corrupting timestamps.
Source Context: Two-way CRM and spreadsheet automation syncing deal status updates automatically
Evidence: A single stage change ping-ponged between two tools hundreds of times within minutes until the monthly quota locked out; adding an integration-source guard condition stopped recursive loops immediately.
