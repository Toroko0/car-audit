# Candidate: API Documentation Lists Endpoints Without Concrete Error Code Table
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Publishing REST reference pages containing only 200 OK happy-path payloads leaves integrators guessing how to handle rate limits, expired tokens, and validation failures cleanly. Document structured error schemas and retryable versus terminal status codes on every endpoint page.
Source Context: Public developer API reference documentation review
Evidence: Integrating partners build brittle blanket retries on 400 validation errors because response documentation omitted status-code semantics.
