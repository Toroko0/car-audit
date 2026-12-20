# Candidate: Email as Primary Identity
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Link user accounts strictly using the immutable `sub` (subject) claim from the ID provider, never the mutable email address.
Source Context: SSO user provisioning
Evidence: A user changed their email address at the IdP, which resulted in the application silently provisioning a brand new, empty account.
