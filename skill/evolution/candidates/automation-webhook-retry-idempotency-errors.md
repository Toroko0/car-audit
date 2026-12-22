# Candidate: Attach Idempotency Keys and Error Outputs to Retried Webhook Automations
Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Guard mutating webhook retries with idempotency keys and handle caller error responses via explicit error outputs inside the main workflow; global error workflows run as separate executions and cannot reply to the original webhook stream.
Source Context: Automated low-code workflow invoking external HTTP APIs from webhooks
Evidence: Retrying timed-out POST requests without idempotency keys creates duplicate records, while relying on a global error workflow drops the caller's HTTP error response.
