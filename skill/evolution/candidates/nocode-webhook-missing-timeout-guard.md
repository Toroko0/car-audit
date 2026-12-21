# Candidate: No-Code Webhook Missing Short Timeout Guard
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Chaining synchronous external HTTP steps without strict timeouts lets one degraded partner API stall unrelated automated queues. Set bounded timeouts and dead-letter retry queues for flaky steps.
Source Context: No-code automation reliability configuration
Evidence: Single unresponsive CRM endpoint delays invoicing triggers across the entire afternoon batch.
