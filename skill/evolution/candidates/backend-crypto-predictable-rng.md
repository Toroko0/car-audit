# Candidate: Predictable Token Generation
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Always use a cryptographically secure pseudo-random number generator for password resets, session IDs, and auth tokens.
Source Context: Password reset token generator
Evidence: Tokens were generated using the system time, allowing attackers to guess concurrent reset links.
