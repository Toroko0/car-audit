# Candidate: Silent Webhook Failures in No-Code Automations Drop Orders Unnoticed
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Letting low-code integrations swallow HTTP 4xx or 5xx responses without dead-letter queues or retry alerts lets broken checkout webhooks silently drop paid customer orders. Enable dead-letter retry queues paired with immediate Slack or email failure notifications on consecutive errors.
Source Context: no-code order automation workflows
Evidence: Adding dead-letter replay queues prevented silent lost fulfillment triggers during temporary third-party API outages.
