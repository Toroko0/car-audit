# Candidate: API READMEs Show Snippets Without Authentication or Error Examples
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Pair every quickstart API call in documentation with an exact auth header example, expected JSON response, and the top two common error codes with fixes. Happy-path snippets alone leave developers debugging 401 and schema errors blindly.
Source Context: Public developer README demonstrating endpoint requests without sample token headers
Evidence: First-time integrators frequently filed tickets over missing content-type and bearer prefixes; adding complete request-response-error blocks cut onboarding friction noticeably.
