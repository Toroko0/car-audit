# Candidate: Slack Inbound Webhook 3-Second Acknowledgment Timeout

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Processing heavy tasks or database queries synchronously inside Slack command webhooks causes Slack to retry requests after a 3-second timeout. Return HTTP 200 immediately and process work asynchronously in background queues.
Source Context: Slack bot slash command handler HTTP endpoint
Evidence: Webhook taking 4 seconds to query database triggered 3 duplicate Slack retry webhooks.
