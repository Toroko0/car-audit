# Candidate: Mutating GET Request
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Strictly adhere to HTTP semantics: GET requests must be read-only and never alter database state.
Source Context: Email unsubscribe link
Evidence: An automated security scanner crawled the application and accidentally unsubscribed all users by visiting GET links.
