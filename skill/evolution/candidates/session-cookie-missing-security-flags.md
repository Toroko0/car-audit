# Candidate: Session Cookies Missing SameSite and Secure Attributes
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Issuing authentication cookies without HttpOnly, Secure, and appropriate SameSite flags exposes active sessions to script theft, plaintext downgrade interception, and cross-site request forgery. Set strict attribute defaults on every session cookie and verify response headers in automated tests.
Source Context: web application session cookie hardening
Evidence: Missing HttpOnly or Secure flags allow session tokens to leak over unencrypted redirects or client script injections.
