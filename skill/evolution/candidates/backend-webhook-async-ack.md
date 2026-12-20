# Candidate: Blocking Webhook Acknowledgment
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Acknowledge incoming webhooks with an HTTP 200 immediately, and process the actual payload asynchronously via a message queue.
Source Context: Heavy data ingestion webhook
Evidence: The external provider suspended the webhook subscription because the application took 15 seconds to process the payload and timed out.
