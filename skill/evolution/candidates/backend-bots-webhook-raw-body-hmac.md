# Candidate: Inbound Webhook Raw Body Middleware Parsing Signature Mismatch

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Computing HMAC signatures over parsed and re-stringified JSON request bodies fails due to key reordering and whitespace changes. Verify HMAC signatures against the unparsed raw request buffer.
Source Context: Webhook receiver HMAC signature validator middleware
Evidence: Valid webhook signature failed verification when framework auto-parsed JSON body prior to HMAC calculation.
