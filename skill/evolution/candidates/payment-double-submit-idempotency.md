# Candidate: Double Submit Payment Idempotency Key Collision
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: A fast double click on the submit payment button can lead to duplicate network requests, causing idempotency collisions or duplicate charges if keys are not generated per-session on the client.
Source Context: Payment checkout submission flow
Evidence: Duplicate charges processed on fast concurrent double clicks when the client does not append a unique idempotency key or disable the submit button immediately.