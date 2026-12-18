# Candidate: PII in URL Paths
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Avoid designing REST APIs that place Personally Identifiable Information (PII) like emails or SSNs directly in the URL path, as URLs are logged globally.
Source Context: API route design
Evidence: Thousands of user email addresses were exposed in the load balancer access logs because the endpoint was designed as `/api/users/john@example.com`.
