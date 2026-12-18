# Candidate: Tokens in Application Logs
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Sanitize or mask the Authorization header and query parameters in application logs and APM tools to prevent credential leakage.
Source Context: API gateway logging
Evidence: A developer searching Kibana for debugging information inadvertently discovered thousands of valid bearer tokens in plain text.
