# Candidate: Session ID Retention Across Privilege Elevation Enables Session Fixation

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Retaining the existing anonymous or low-privilege session identifier after successful user authentication or role elevation allows an attacker who pre-seeded the session cookie to inherit elevated privileges; regenerate session IDs immediately upon authentication and privilege changes.
Source Context: Backend web application authentication controller and session manager
Evidence: Session cookie value remained unchanged before and after admin authentication, permitting session hijacking via pre-set session cookie.
