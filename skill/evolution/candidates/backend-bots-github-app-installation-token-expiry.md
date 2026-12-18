# Candidate: GitHub App Installation Token 1-Hour Expiry Silent Failure

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Caching GitHub App installation tokens beyond their 1-hour expiration time causes downstream API calls to fail with 401 Unauthorized errors. Refresh installation access tokens before expiration when token lifetime falls under 5 minutes.
Source Context: GitHub App bot token authentication manager
Evidence: Long-running bot process failed with HTTP 401 on hour 2 due to expired installation token.
