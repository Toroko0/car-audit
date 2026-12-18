# Candidate: String Comparison Timing Attack
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Use constant-time string comparison functions when verifying API keys, HMAC signatures, or passwords to prevent timing attacks.
Source Context: Custom webhook signature verification
Evidence: An attacker forged a valid signature by statistically measuring the response times of character guesses.
