# Candidate: Webhook Signature Verification Without Timestamp Tolerance
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Verifying only the HMAC signature of incoming webhooks without checking a signed timestamp window lets attackers replay captured valid payloads indefinitely. Include the timestamp in the signed payload and reject deliveries older than a short tolerance such as five minutes.
Source Context: public webhook ingestion endpoint
Evidence: A previously captured valid webhook request passes HMAC validation hours later when no freshness window is enforced on the delivery timestamp.
