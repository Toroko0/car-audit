# Candidate: Automation Bot Missing Retry-After Jitter
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Retrying HTTP 429 or 503 responses immediately on fixed timers amplifies load spikes and prolongs API throttling. Honor Retry-After headers and apply exponential backoff with randomized jitter.
Source Context: Scheduled backend automation bot worker
Evidence: Worker fleet triggers cascading lockouts after a brief upstream rate-limit window.
