# Candidate: Webhook Consumers Process Retries Without Event ID Deduplication
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Record processed webhook delivery IDs inside a durable store with a bounded TTL and ignore duplicates safely before executing side effects. Upstream providers deliver at-least-once webhooks and retry on slow 200 responses.
Source Context: Automation bot posting Slack notifications directly inside an un-deduplicated webhook handler
Evidence: Transient upstream timeouts triggered duplicate alerts and actions; persisting event IDs made handlers cleanly idempotent.
