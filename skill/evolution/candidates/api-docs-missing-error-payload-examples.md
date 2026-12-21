# Candidate: API Docs Showing Happy Path Without Error Payloads
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: When endpoint docs list only successful response samples, integrators miss rate-limit and validation formats until production failures occur; pair every endpoint with representative 4xx and 5xx error bodies.
Source Context: Partner integration support queue repeatedly asking how to parse retryable error responses
Evidence: Publishing concrete error JSON examples eliminated repetitive integration troubleshooting tickets.