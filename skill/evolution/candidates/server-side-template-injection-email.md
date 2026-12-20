# Candidate: Server Side Template Injection Email
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Never render unvalidated user input directly inside server-side template engines to prevent Server-Side Template Injection (SSTI) leading to remote code execution.
Source Context: Email notification rendering service processing user profile fields
Evidence: An attacker injected template syntax (`{{7*7}}`) into their display name, which the backend template engine evaluated and executed, revealing server environment variables.
