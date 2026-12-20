# Candidate: Session Fixation Missing Token Rotation
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Explicitly rotate or regenerate the session identifier immediately upon successful authentication to prevent attackers from hijacking the account via a pre-seeded, known session ID.
Source Context: Web application session management on login
Evidence: An attacker sent a victim a link containing `?sessionid=12345`; when the victim logged in, the application reused `12345`, allowing the attacker to access the victim's authenticated session.