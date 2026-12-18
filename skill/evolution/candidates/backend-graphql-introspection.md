# Candidate: Introspection Leak
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Disable GraphQL introspection in production environments to prevent attackers from mapping the entire API surface and internal schemas.
Source Context: Public GraphQL API
Evidence: An attacker used introspection to discover an undocumented internal administrative mutation.
