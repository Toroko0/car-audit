# Candidate: Session Fixation via Pre-Authentication Cookie ID Reuse

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Maintaining the same HTTP session ID cookie across user login state transitions allows attackers to hijack pre-seeded session keys. Regenerate session identifiers immediately upon successful user authentication.
Source Context: Web application session manager and login handler
Evidence: Attacker pre-set session cookie value remained valid and active after victim logged in.
