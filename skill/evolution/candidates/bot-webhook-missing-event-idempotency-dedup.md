# Candidate: Automation Bot Webhook Handler Replays Duplicate Messages
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Processing chat or platform webhook events without persisting seen event identifiers lets at-least-once retries post duplicate commands, double-award points, or trigger repeat deployments. Store processed event IDs with bounded TTL deduplication before running side effects.
Source Context: Chat bot webhook ingestion and command automation handler
Evidence: Transient upstream HTTP timeouts cause webhook providers to redeliver identical events and trigger duplicate bot replies.
