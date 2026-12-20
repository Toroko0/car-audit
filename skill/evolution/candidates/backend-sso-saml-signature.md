# Candidate: SAML Signature Wrapping
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Ensure SAML parsers strictly validate the signature against the specific XML node containing the assertion, rejecting XML signature wrapping attacks.
Source Context: Enterprise SSO integration
Evidence: An attacker logged in as the CEO by appending a forged, unsigned assertion to a valid, signed low-privileged response.
