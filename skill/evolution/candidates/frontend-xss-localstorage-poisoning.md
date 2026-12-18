# Candidate: LocalStorage Poisoning
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Treat data retrieved from `localStorage` as untrusted user input and sanitize it before rendering, as XSS vulnerabilities on any subdomain can poison the storage.
Source Context: Client-side theme and settings hydration
Evidence: An attacker used a minor vulnerability on the marketing subdomain to poison the local storage, gaining persistent XSS on the main app domain.
