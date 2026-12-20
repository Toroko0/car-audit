# Candidate: Rate Limit Retry Thundering Herd
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Retrying rate limited API calls at fixed intervals without random jitter causes thundering herd request spikes -> Implement exponential backoff with full jitter when handling 429 response codes.
Source Context: Automated API integration synchronizing third party platform resources
Evidence: Synchronized bot instances hit API rate limits simultaneously and retry in lockstep, prolonging rate limit blocks
