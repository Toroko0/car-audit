# Candidate: Missing Payment Idempotency
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Use the unique event ID provided by the payment gateway to enforce database-level idempotency on webhook handlers.
Source Context: Payment success webhook
Evidence: A network retry from the payment gateway resulted in the user being credited digital currency twice.
