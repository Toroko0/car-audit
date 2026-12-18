# Candidate: Bearer Token Query Parameter Leakage
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Accepting access tokens in HTTP GET query parameters leaks credentials to server access logs -> Require Bearer tokens exclusively in Authorization HTTP request headers.
Source Context: REST API authentication middleware validating API access tokens
Evidence: Edge reverse proxies and browser history record raw query strings, exposing authentication tokens in plain text logs
