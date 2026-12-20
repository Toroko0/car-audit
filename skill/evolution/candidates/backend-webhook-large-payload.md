# Candidate: Massive Webhook Payload
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Send a lightweight event notification (e.g., entity ID and status) rather than embedding a 10MB document directly in the webhook payload.
Source Context: Document processing completion webhook
Evidence: The webhook dispatcher ran out of memory because 100 concurrent webhooks tried to serialize 15MB PDFs in the JSON body.
