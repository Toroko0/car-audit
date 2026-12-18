# Candidate: Token Timing Side-Channel
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Use constant-time string comparison when verifying session IDs or API tokens to prevent attackers from inferring valid tokens via timing side-channels.
Source Context: Custom session middleware
Evidence: An attacker extracted active session IDs by measuring the microsecond differences in API response times when guessing token characters.
