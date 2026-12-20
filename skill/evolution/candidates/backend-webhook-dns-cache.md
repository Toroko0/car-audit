# Candidate: Stale DNS in Webhook Dispatch
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Ensure the webhook dispatcher honors DNS TTLs and re-resolves target domain names to handle customer infrastructure changes.
Source Context: Outbound webhook dispatcher
Evidence: A customer migrated their webhook receiver to a new IP, but the dispatcher kept sending payloads to the old cached IP.
