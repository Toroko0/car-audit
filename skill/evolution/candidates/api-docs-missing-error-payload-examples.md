# Candidate: API READMEs Showing Requests Without Error Response Payloads
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Documenting only happy-path HTTP 200 examples forces integrators to guess failure schemas, retryability, and rate-limit headers by provoking errors in staging. Pair every endpoint reference with representative 4xx and 5xx error bodies, idempotency guidance, and runnable minimal curl examples.
Source Context: public developer api documentation
Evidence: Support tickets concentrate on parsing unexpected validation and rate-limit error shapes omitted from endpoint quickstarts.
