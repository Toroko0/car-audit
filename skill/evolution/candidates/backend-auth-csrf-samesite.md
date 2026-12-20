# Candidate: SameSite Cookie CSRF Bypass
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Set SameSite=Lax or Strict on all session cookies to prevent cross-site request forgery.
Source Context: Session cookie configuration
Evidence: Vulnerability scanner bypassed Origin checks due to missing SameSite attribute.
