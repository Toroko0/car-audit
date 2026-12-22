# Candidate: API Doc Missing Rate Limit Retry Example
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Documenting endpoint schemas while omitting concrete HTTP 429 retry-after backoff examples leads integrators to hammer APIs with tight retry loops; include a short runnable backoff snippet inside the quickstart docs.
Source Context: Public developer API reference documentation
Evidence: Support teams traced recurring partner throttling bursts to naive loops retrying immediately on rate-limit responses.
