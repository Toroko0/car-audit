# Candidate: No-Code Automation Fails Silently Without Dead-Letter Alerting
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Connecting critical lead-routing or billing webhooks through no-code automation steps without configuring failure email or Slack alerts lets expired API tokens drop customer requests silently for weeks. Enable error notifications and review failed task logs weekly.
Source Context: Operations no-code integration reliability monitoring checklist
Evidence: An expired CRM OAuth connection silently halts inbound demo notifications until sales notices zero new leads.
