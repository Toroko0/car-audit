# Candidate: No-Code Automation Triggering Infinite Webhook Loops
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: When a webhook automation updates the same record type that triggers it without an origin filter or idempotency key, it creates an infinite retry loop and exhausts task quotas; add a bot-actor exclusion filter and deduplicate by event ID.
Source Context: Operations workflow automation audit
Evidence: Repeated webhook executions exhausted monthly task quotas within minutes when record updates re-fired the same trigger.
