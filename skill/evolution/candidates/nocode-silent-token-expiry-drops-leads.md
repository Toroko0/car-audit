# Candidate: No-Code Workflows Silently Drop Failed Webhook Events Without Alerts
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Enable immediate failure notifications and dead-letter retry queues on every business-critical no-code automation. Silent task halts after an expired API token lose incoming leads or orders for days unnoticed.
Source Context: Lead-routing automation silently paused after an upstream CRM OAuth token expired
Evidence: Three days of inbound demo requests stopped reaching sales reps with zero alert; adding failure webhooks to team chat caught token expirations immediately.
