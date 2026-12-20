# Candidate: Webhook HMAC Signature Timestamp Replay Window Expiry

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Validating webhook HMAC signatures without checking payload timestamps against maximum allowed clock drift allows attackers to replay old webhook requests. Reject webhook signatures where the timestamp header deviates by more than 300 seconds.
Source Context: Inbound platform webhook signature verification handler
Evidence: Attacker replayed an old valid webhook request with a valid HMAC signature to duplicate a bot action.
