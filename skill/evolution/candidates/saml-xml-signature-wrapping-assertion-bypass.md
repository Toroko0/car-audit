# Candidate: SAML XML Signature Wrapping Enables Identity Impersonation

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Verifying SAML response signatures without validating the exact XPath location of the signed Assertion element allows attackers to inject unsigned cloned assertions that alter user identity claims; validate XPath structure and bind signature verification strictly to the evaluated assertion element.
Source Context: Enterprise SSO SAML 2.0 service provider authentication handler
Evidence: SAML parser validated signature on outer response element while extracting NameID claim from an injected unsigned inner assertion.
