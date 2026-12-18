# Candidate: CORS Wildcard Credentials Exposure
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Never combine `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true` in API response headers, as this misconfiguration violates CORS specs and risks credential exposure.
Source Context: API gateway CORS middleware configuration
Evidence: A backend service configured wildcard origins alongside credentials, allowing untrusted third-party web origins to read authenticated API responses via fetch requests.