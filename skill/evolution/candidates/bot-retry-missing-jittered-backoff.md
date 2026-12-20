# Candidate: Bot Retry Loops Without Jittered Backoff Amplify Outages
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Retrying failed webhook or API calls on fixed constant intervals causes synchronized retry storms across bot fleets that keep recovering upstream services overloaded. Use capped exponential backoff with full random jitter and stop retrying non-idempotent or 4xx client errors immediately.
Source Context: automated integration bot retry handler
Evidence: Upstream rate-limit recoveries stall repeatedly because concurrent bot workers resend failed requests at the same second.
