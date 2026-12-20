# Candidate: API Reference Omitting Error Payloads and Rate Limits
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: When API documentation shows only 200 OK happy-path examples without enumerating 4xx/5xx error schemas, retryable flags, and rate-limit headers, integrators mis-handle failures in production; document concrete error payloads and backoff headers per endpoint.
Source Context: Developer documentation review
Evidence: Integrators retried 400 validation errors infinitely because error semantics were undocumented.
