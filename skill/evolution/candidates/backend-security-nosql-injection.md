# Candidate: NoSQL Operator Injection
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Sanitize incoming JSON payloads to strip unexpected NoSQL operators (e.g., $gt, $ne) before passing them to database queries.
Source Context: MongoDB authentication query
Evidence: An attacker bypassed the login screen by sending `{"username": "admin", "password": {"$ne": null}}`.
