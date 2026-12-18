# Candidate: Webhook Listener Synchronous Execution Timeout
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Synchronously processing complex automation logic inside webhook receiver endpoints causes gateway timeouts -> Enqueue webhook payloads immediately to worker queue and return HTTP 202.
Source Context: Slack and Telegram automation bot receiving high volume webhook events
Evidence: Webhook providers drop connections and mark endpoints unhealthy when response times exceed 3 second timeout window
