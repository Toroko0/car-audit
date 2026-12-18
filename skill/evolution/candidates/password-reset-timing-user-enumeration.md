# Candidate: Password Reset Timing User Enumeration
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Ensure the response time for password reset and account recovery endpoints is uniform regardless of account existence to prevent attackers from harvesting valid email addresses via timing side-channels.
Source Context: Account recovery and password reset API endpoints
Evidence: The `/forgot-password` endpoint took 50ms for invalid emails but 800ms for valid emails (due to synchronous email dispatch), allowing an attacker to script email enumeration.