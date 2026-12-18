# Candidate: Mass Assignment Model Injection
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Auto-binding un-sanitized JSON request bodies directly to ORM database models allows attackers to overwrite administrative fields (like is_admin or ole). Fix: Use Data Transfer Objects (DTOs) or explicit request body field allowlists (DataBinder.setAllowedFields) during deserialization.
Source Context: handling user profile update requests on an user account endpoint.
Evidence: An attacker appends "is_admin": true to their profile update JSON payload, escalating their privileges to system administrator.
