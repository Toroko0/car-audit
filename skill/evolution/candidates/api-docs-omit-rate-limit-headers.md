# Candidate: API Docs Omit Concrete Rate-Limit Headers and Retry Guidance
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Document exact rate-limit windows, returned throttle headers, and recommended exponential backoff handling inside public API references. Unspecified limits force integrators to discover 429 ceilings during production bursts.
Source Context: Public REST API docs omitting quota reset header names and backoff advice
Evidence: Adding explicit rate-limit tables cut client integration tickets sharply.
