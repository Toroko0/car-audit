# Candidate: Token Bucket Rate Limiter Refill Integer Overflow Stall

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Calculating rate limiter token refills using integer millisecond arithmetic without bounds checking overflows 32-bit integers after long idle periods. Clamp token bucket refill calculations to the maximum capacity.
Source Context: Bot API rate limiting token bucket middleware
Evidence: Worker thread froze after 24 hours idle because timestamp delta multiplied by rate exceeded integer max.
