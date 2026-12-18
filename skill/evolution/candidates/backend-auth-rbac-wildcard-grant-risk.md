# Candidate: RBAC Wildcard Permission Over-Grant Security Risk

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Granting wildcard permission patterns like tenant star to custom role definitions unintentionally delegates administrative capabilities over sensitive sub-resources. Require explicit permission mapping without top-level wildcards.
Source Context: Role-Based Access Control permission evaluation engine
Evidence: Granting wildcard billing access allowed non-admin role to modify audit log settings.
