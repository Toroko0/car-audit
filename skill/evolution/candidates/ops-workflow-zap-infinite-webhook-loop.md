# Candidate: No-Code Automation Infinite Update Loop
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Triggering a no-code workflow on record updates and writing back to the same record without a guard condition creates an infinite execution loop that exhausts monthly task quotas. Add a filter ignoring bot-authored updates or check a sentinel field.
Source Context: No-code CRM and ticketing automations
Evidence: A single ticket edit triggers thousands of recursive webhook runs within minutes until the account hits rate limits
