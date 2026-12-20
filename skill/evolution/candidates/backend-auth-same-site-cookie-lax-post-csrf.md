# Candidate: Cookie SameSite Lax Method Change Top-Level POST CSRF

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Relying on SameSite Lax cookies for CSRF defense on HTTP POST endpoints allows CSRF when forms are submitted via top-level window navigation. Require explicit anti-CSRF tokens or SameSite Strict on state-changing endpoints.
Source Context: Cookie-based session authentication and CSRF protection
Evidence: Cross-site top-level POST form navigation sent session cookies and executed unauthorized mutations.
