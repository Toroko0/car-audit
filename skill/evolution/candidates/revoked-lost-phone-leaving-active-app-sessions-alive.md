# Candidate: Password Reset Leaving Stolen Device Sessions Authorized

Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: When users change a compromised password without triggering global session revocation, existing refresh tokens on lost or stolen phones stay signed in indefinitely. Explicitly sign out all active sessions and revoke third-party app tokens immediately after rotating credentials.
Source Context: personal account compromise recovery procedure
Evidence: Digital identity security frameworks treat credential rotation and active session revocation as separate mandatory steps during incident containment.
