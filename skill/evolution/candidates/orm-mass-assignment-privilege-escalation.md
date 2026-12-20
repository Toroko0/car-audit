# Candidate: ORM Mass Assignment Privilege Escalation
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Never pass raw HTTP request body objects directly into database update methods; explicitly whitelist allowed updatable fields to prevent Mass Assignment privilege escalation.
Source Context: User profile update REST controller
Evidence: An attacker updated their own account role from `user` to `admin` by injecting `role: "admin"` into the JSON payload during a routine profile update request.