# Candidate: JSON Prototype Pollution
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Use Object.create(null) or robust deep-merge libraries when recursively merging parsed JSON payloads to prevent JavaScript prototype pollution.
Source Context: Node.js configuration merge utility
Evidence: An attacker injected a `__proto__` key in the JSON payload, altering global object behavior and bypassing authentication checks.
