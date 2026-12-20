# Candidate: No-Code Automation Self-Update Triggers Infinite Billing Loop
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Configuring a workflow trigger on record modification while an action step updates the same record without a guard flag or bot-user filter creates an infinite loop that exhausts automation quotas rapidly. Add an explicit status guard or ignore updates performed by the automation identity.
Source Context: No-code CRM and ticketing automation workflow
Evidence: A ticket-sync automation writing a timestamp back to the triggering issue fires thousands of redundant tasks within minutes until rate-limited.
