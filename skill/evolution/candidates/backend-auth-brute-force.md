# Candidate: Missing Login Rate Limit
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Implement strict IP and user-based rate limiting on all authentication endpoints to prevent credential stuffing.
Source Context: Public login endpoint
Evidence: An attacker automated 10,000 login attempts per minute using leaked credentials from a public dump.
