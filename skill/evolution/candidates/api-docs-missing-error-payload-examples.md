# Candidate: API Docs Missing Authentication Error Examples Stall Integration
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Documenting only happy-path 200 JSON responses leaves integrators guessing how expired tokens, rate-limit headers, and validation payloads look in production. Include one complete runnable curl quickstart alongside realistic 400, 401, and 429 error response bodies and retry guidance.
Source Context: public developer API documentation
Evidence: Adding realistic 401 and 429 payload examples eliminated repetitive integration-support tickets around auth header formatting.
