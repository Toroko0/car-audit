# Candidate: Fixed Window Bursting
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Use a token bucket, leaky bucket, or sliding window algorithm instead of fixed window rate limiting to prevent traffic spikes exactly at the window reset boundary.
Source Context: API Gateway rate limiter
Evidence: At midnight, 10,000 clients instantly exhausted their daily quota in the first second, overwhelming the backend.
