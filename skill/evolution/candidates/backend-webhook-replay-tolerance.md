# Candidate: Loose Timestamp Tolerance
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Reject webhook payloads if their signed timestamp is more than 5 minutes old to strictly narrow the window for replay attacks.
Source Context: Time-based webhook security
Evidence: An attacker intercepted a valid webhook and successfully replayed it 3 days later because the server ignored the payload timestamp.
