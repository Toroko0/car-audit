# Candidate: Missing Refresh Token Rotation
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Implement refresh token rotation and automatic reuse detection to revoke access if a refresh token is stolen and used by an attacker.
Source Context: OAuth2 session management
Evidence: An attacker exfiltrated a refresh token from a local database and maintained persistent access for 6 months undetected.
