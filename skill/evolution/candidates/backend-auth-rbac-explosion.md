# Candidate: Role Explosion
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Transition from pure RBAC (Role-Based Access Control) to ABAC (Attribute-Based Access Control) when business rules require hundreds of highly specific, overlapping roles.
Source Context: Enterprise permissions system
Evidence: The system became unmanageable because administrators had to create bespoke roles like "Editor_US_Region_Finance" for every edge case.
