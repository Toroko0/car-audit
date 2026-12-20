# Candidate: SAML Response XML Signature Wrapping Authentication Bypass

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Verifying SAML XML signatures without validating assertion element XPaths allows XML Signature Wrapping attacks that inject fake assertions. Require strict XPath-bound signature validation on SAML assertions.
Source Context: SAML 2.0 Service Provider assertion consumer service
Evidence: Injected unsigned malicious assertion into SAML response was processed as authenticated user identity.
