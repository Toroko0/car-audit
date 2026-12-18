# Candidate: Out of Order Payment Events
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Do not assume webhooks arrive sequentially. Check current database state before transitioning (e.g., ignore creation if already cancelled).
Source Context: Subscription status handler
Evidence: A subscription_created event arrived after subscription_cancelled, leaving the user with free active access.
