# Candidate: Oversized Webhook Payloads Silently Truncate Multi-Item Batches

Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: No-code automation platforms enforce strict payload size and step-timeout caps that drop trailing records when an upstream batch grows unexpectedly large. Split batch processing into paginated chunks with explicit item-count reconciliation after every run.
Source Context: Webhook-driven operational automations processing variable-size record batches.
Evidence: Reliability engineering guidance recommends bounded batch sizes and explicit reconciliation checks to prevent silent partial drops.
