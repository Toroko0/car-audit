# Candidate: API Documentation Omitting Error Codes and Retryability
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Documenting only 200 OK happy-path examples in API references without enumerating domain error codes and retryability forces clients to guess failure handling. Document every error status, machine-readable code, and whether the request is safe to retry.
Source Context: External developer API documentation
Evidence: Integrators retry non-idempotent 400 validation errors or fail to back off on 429 rate limits when error schemas are undocumented
