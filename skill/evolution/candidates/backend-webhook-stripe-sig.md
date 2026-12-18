# Candidate: Ignored Webhook Signatures
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Cryptographically verify webhook signatures using the provider secret before parsing the payload to prevent spoofed payments.
Source Context: Stripe webhook endpoint
Evidence: An attacker bypassed checkout by simply curling a fake payment_success JSON payload to the open endpoint.
