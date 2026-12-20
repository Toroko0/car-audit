# Candidate: GitHub API Secondary Rate Limit Trigger Abuse Ban

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Making rapid parallel requests to GitHub API mutation endpoints triggers secondary rate limits even when overall hourly quota remains available. Throttle concurrent requests and back off exponentially on HTTP 403 or 429 responses.
Source Context: Automated GitHub bot bulk PR management service
Evidence: Rapid parallel creation of 50 PR comments caused GitHub to return HTTP 403 Secondary Rate Limit Exceeded.
