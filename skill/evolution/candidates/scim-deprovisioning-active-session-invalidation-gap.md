# Candidate: SCIM Deprovisioning Omits Synchronous Session and Token Invalidation

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Updating user state to deactivated via SCIM API without synchronously revoking active OAuth access tokens and terminating session store entries leaves an unauthorized persistence window; trigger immediate session teardown and token denylisting upon SCIM deprovisioning calls.
Source Context: Enterprise identity synchronization SCIM server integration
Evidence: User marked inactive via SCIM API retained access to active WebSocket connections and valid bearer tokens until token expiration.
