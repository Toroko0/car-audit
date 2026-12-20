# Candidate: Webhook Replay Attack
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Verify the timestamp included in the webhook signature header and reject payloads older than a short tolerance window (e.g., 5 minutes).
Source Context: Incoming payment gateway webhook
Evidence: A malicious actor intercepted a successful payment webhook and replayed it 20 times to artificially inflate their wallet balance.
