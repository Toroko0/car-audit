# Candidate: Session Fixation via Login Identifier Reuse
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Retaining pre authentication session identifiers after successful user login allows session fixation attacks -> Regenerate session ID and issue new session token immediately upon authentication.
Source Context: Web application user authentication flow setting session cookies
Evidence: Attacker pre sets session cookie on victim device and hijacks authenticated session state post login
