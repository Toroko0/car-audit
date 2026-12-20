# Candidate: Session ID Cookie Missing HttpOnly Flag XSS Theft

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Setting authentication session cookies without the HttpOnly attribute exposes raw session tokens to client-side JavaScript execution during Cross-Site Scripting incidents. Enforce HttpOnly and Secure flags on all session cookies.
Source Context: Web application session cookie emitter
Evidence: Stored XSS payload accessed document.cookie and exfiltrated active session tokens to attacker server.
