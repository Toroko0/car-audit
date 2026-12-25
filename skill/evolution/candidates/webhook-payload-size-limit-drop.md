# Candidate: Oversized Webhook Payloads Silently Drop Automation Events

Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: Passing full document bodies or base64-encoded attachments through low-code webhook bridges breaches platform payload caps and drops trigger events without alerting operators. Pass only compact record identifiers over webhooks and fetch large blobs lazily from storage when required.
Source Context: Automated workflow orchestration bridging CRM records and cloud storage
Evidence: Low-code webhook endpoints routinely enforce payload limits between one and six megabytes before rejecting incoming requests.
