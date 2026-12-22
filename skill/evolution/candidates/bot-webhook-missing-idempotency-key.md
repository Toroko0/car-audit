# Candidate: Bot Webhook Missing Idempotency Key
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Processing incoming chat or webhook events without recording processed event IDs causes duplicate replies or double actions when platforms retry delayed deliveries; store handled event IDs with a short TTL and skip duplicates immediately.
Source Context: Automated chat bot webhook handler
Evidence: Transient response latency triggered webhook retries that posted identical confirmation messages three times into team channels.
