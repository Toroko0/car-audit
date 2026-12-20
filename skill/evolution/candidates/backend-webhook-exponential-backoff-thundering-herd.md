# Candidate: Webhook Retry Delivery Thundering Herd Without Jitter

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Dispatching failed webhook retries using deterministic exponential backoff intervals synchronizes retry bursts across degraded client endpoints, triggering thundering herd failures on downstream receivers.
Source Context: Asynchronous event delivery worker retrying failed webhooks
Evidence: Receiver service experiences cascading 503 outage due to synchronized retry spikes every 30 seconds
