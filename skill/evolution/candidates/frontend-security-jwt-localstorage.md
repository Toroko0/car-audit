# Candidate: JWT in LocalStorage
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Store sensitive authentication tokens (like JWTs) in HttpOnly, Secure, SameSite cookies to protect them from XSS exfiltration, rather than in `localStorage`.
Source Context: SPA Authentication architecture
Evidence: A minor XSS vulnerability in a marketing script allowed attackers to silently steal thousands of JWTs stored in `localStorage`.
